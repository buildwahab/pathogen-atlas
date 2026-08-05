"use client";

import { Center, Resize, useGLTF } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { memo, useEffect, useLayoutEffect, useMemo, useRef } from "react";
import type { Material, Object3D } from "three";
import { Color, MathUtils, Mesh } from "three";

type ModelProps = {
  onLoad: () => void;
  selectedStructure?: string | null;
  src: string;
  xRayMode?: boolean;
};

type AtlasMaterial = Material & {
  color?: Color;
  emissive?: Color;
  emissiveIntensity?: number;
  opacity: number;
  transparent: boolean;
  depthWrite: boolean;
  alphaTest?: number;
};

type XRayOriginal = {
  alphaTest: number;
  depthWrite: boolean;
  opacity: number;
  transparent: boolean;
};

type SelectionMaterialState = {
  color?: Color;
  emissive?: Color;
  emissiveIntensity?: number;
  highlighted: boolean;
  material: AtlasMaterial;
  searchText: string;
};

const XRAY_OPACITY = 0.32;
const XRAY_USERDATA_KEY = "__paXRayOriginal";
const HIGHLIGHT_TRANSITION_SPEED = 8;
const HIGHLIGHT_COLOR_MIX = 0.3;
const HIGHLIGHT_EMISSIVE_MIX = 0.68;
const HIGHLIGHT_EMISSIVE_INTENSITY = 0.5;
const TRANSITION_EPSILON = 0.002;
const STRUCTURE_STOP_WORDS = new Set([
  "protein",
  "viral",
  "virus",
  "structure",
]);
const SELECTED_COLOR = new Color("#ff8a65");
const SELECTED_EMISSIVE = new Color("#d8563d");
/** ~15% larger default size; CSS + canvas fill handle stage attachment. */
const MODEL_SCALE = 1.01;
/** Centered in canvas — pedestal is pure CSS under the model wrap. */
const MODEL_VERTICAL_OFFSET = 0;

function isMesh(object: Object3D): object is Mesh {
  return (object as Mesh).isMesh === true;
}

function getMaterials(object: Object3D): AtlasMaterial[] {
  if (!isMesh(object) || !object.material) {
    return [];
  }

  return (Array.isArray(object.material)
    ? object.material
    : [object.material]) as AtlasMaterial[];
}

/**
 * Deep-clone a glTF scene and give every mesh its own material instances.
 * Prevents shared-cache materials from blocking X-Ray on desktop/tablet.
 */
function createIsolatedScene(source: Object3D): Object3D {
  const root = source.clone(true);

  root.traverse((child) => {
    if (!isMesh(child) || !child.material) {
      return;
    }

    if (Array.isArray(child.material)) {
      child.material = child.material.map((material) => {
        const cloned = material.clone() as AtlasMaterial;
        // Drop any stale X-Ray bookkeeping from a previous shared instance.
        delete cloned.userData[XRAY_USERDATA_KEY];
        return cloned;
      });
    } else {
      const cloned = child.material.clone() as AtlasMaterial;
      delete cloned.userData[XRAY_USERDATA_KEY];
      child.material = cloned;
    }
  });

  return root;
}

/** Cache isolated scenes so virus switches don't re-clone every time. */
const isolatedSceneCache = new Map<string, Object3D>();

function getIsolatedScene(src: string, source: Object3D): Object3D {
  const cached = isolatedSceneCache.get(src);
  if (cached) {
    return cached;
  }
  const isolated = createIsolatedScene(source);
  isolatedSceneCache.set(src, isolated);
  return isolated;
}

function getXRayOriginal(material: AtlasMaterial): XRayOriginal {
  const existing = material.userData[XRAY_USERDATA_KEY] as
    | XRayOriginal
    | undefined;

  if (existing) {
    return existing;
  }

  const original: XRayOriginal = {
    alphaTest: typeof material.alphaTest === "number" ? material.alphaTest : 0,
    depthWrite: material.depthWrite !== false,
    opacity:
      typeof material.opacity === "number" && Number.isFinite(material.opacity)
        ? material.opacity
        : 1,
    transparent: Boolean(material.transparent),
  };
  material.userData[XRAY_USERDATA_KEY] = original;
  return original;
}

/**
 * Apply or clear X-Ray on the live scene graph.
 * Works on phone, tablet, and desktop for the currently loaded virus.
 */
function applyXRayToObject(object: Object3D | null, enabled: boolean): number {
  if (!object) {
    return 0;
  }

  let updated = 0;

  object.traverse((child) => {
    getMaterials(child).forEach((material) => {
      if (typeof material.opacity !== "number") {
        return;
      }

      const original = getXRayOriginal(material);

      if (enabled) {
        material.transparent = true;
        material.depthWrite = false;
        material.opacity = XRAY_OPACITY;
        // Opaque GLTF materials sometimes keep alphaTest that blocks soft fade.
        if (typeof material.alphaTest === "number") {
          material.alphaTest = 0;
        }
      } else {
        material.opacity = original.opacity;
        material.transparent = original.transparent;
        material.depthWrite = original.depthWrite;
        if (typeof material.alphaTest === "number") {
          material.alphaTest = original.alphaTest;
        }
      }

      material.needsUpdate = true;
      updated += 1;
    });
  });

  return updated;
}

function collectSelectionMaterials(object: Object3D): SelectionMaterialState[] {
  const materialStates = new Map<AtlasMaterial, SelectionMaterialState>();

  object.traverse((child) => {
    getMaterials(child).forEach((material) => {
      const searchText = `${child.name} ${material.name}`.toLowerCase();
      const existingState = materialStates.get(material);

      if (existingState) {
        existingState.searchText += ` ${searchText}`;
        return;
      }

      materialStates.set(material, {
        color: material.color?.clone(),
        emissive: material.emissive?.clone(),
        emissiveIntensity: material.emissiveIntensity,
        highlighted: false,
        material,
        searchText,
      });
    });
  });

  return [...materialStates.values()];
}

function getStructureTokens(label: string): string[] {
  return label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(
      (token) =>
        token.length > 0 &&
        !STRUCTURE_STOP_WORDS.has(token),
    );
}

function getMatchScore(searchText: string, tokens: string[]): number {
  const searchTokens = new Set(getStructureTokens(searchText));

  return tokens.reduce((score, token) => {
    if (!searchTokens.has(token)) {
      return score;
    }

    // Longer terms are more anatomically specific than abbreviations such as M or N.
    return score + Math.max(token.length, 1);
  }, 0);
}

function setSelectionTargets(
  materialStates: SelectionMaterialState[],
  selectedStructure: string | null,
): boolean {
  if (!selectedStructure) {
    materialStates.forEach((state) => {
      state.highlighted = false;
    });
    return materialStates.length > 0;
  }

  const tokens = getStructureTokens(selectedStructure);
  const scoredMaterials = materialStates.map((state) => ({
    score: getMatchScore(state.searchText, tokens),
    state,
  }));
  const bestScore = Math.max(
    0,
    ...scoredMaterials.map(({ score }) => score),
  );

  scoredMaterials.forEach(({ score, state }) => {
    // A missing structure is intentionally a no-op rather than a whole-model fallback.
    state.highlighted = bestScore > 0 && score === bestScore;
  });

  // Animate both a new match and restoration of any previously highlighted material.
  return materialStates.length > 0;
}

function dampColor(
  current: Color,
  target: Color,
  delta: number,
): boolean {
  const alpha = 1 - Math.exp(-HIGHLIGHT_TRANSITION_SPEED * delta);
  current.lerp(target, alpha);

  if (
    Math.abs(current.r - target.r) <= TRANSITION_EPSILON &&
    Math.abs(current.g - target.g) <= TRANSITION_EPSILON &&
    Math.abs(current.b - target.b) <= TRANSITION_EPSILON
  ) {
    current.copy(target);
    return true;
  }

  return false;
}

function Model({
  onLoad,
  selectedStructure,
  src,
  xRayMode = false,
}: ModelProps) {
  // useDraco=true, useMeshopt=true — matches optimized GLBs.
  const gltf = useGLTF(src, true, true);
  const invalidate = useThree((state) => state.invalidate);
  const modelGeometry = useRef<Object3D>(null);
  const selectionMaterials = useRef<SelectionMaterialState[]>([]);
  const selectionTransitioning = useRef(false);
  const xRayEnabled = useRef(xRayMode);
  // Keep asserting X-Ray for a few frames after toggle (demand frameloop + late attach).
  const xRayAssertFrames = useRef(0);

  // Own a fully isolated scene+materials per model URL (cached for fast virus switches).
  const isolatedScene = useMemo(
    () => getIsolatedScene(src, gltf.scene),
    [gltf.scene, src],
  );

  useEffect(() => {
    onLoad();
  }, [onLoad]);

  /**
   * Apply final scale + stage offset before the first paint.
   * (Previously scale started at 1 then dropped to 0.9 one frame later, which
   * made the virus appear high/cropped then fall into place on desktop.)
   */
  useLayoutEffect(() => {
    const model = modelGeometry.current;

    if (!model) {
      return;
    }

    model.position.set(0, MODEL_VERTICAL_OFFSET, 0);
    model.scale.setScalar(MODEL_SCALE);

    selectionMaterials.current = collectSelectionMaterials(model);

    applyXRayToObject(model, xRayEnabled.current);
    if (xRayEnabled.current) {
      xRayAssertFrames.current = 8;
    }

    invalidate();

    return () => {
      applyXRayToObject(model, false);
      model.position.set(0, 0, 0);
      model.scale.setScalar(1);
      selectionMaterials.current = [];
    };
  }, [invalidate, isolatedScene, src]);

  useEffect(() => {
    xRayEnabled.current = xRayMode;

    const applyLive = () => {
      const count = applyXRayToObject(modelGeometry.current, xRayMode);
      invalidate();
      return count;
    };

    applyLive();
    xRayAssertFrames.current = xRayMode ? 12 : 4;

    // Extra passes cover Center/Resize settling on desktop (faster frames than phone).
    let frameTwo = 0;
    let frameThree = 0;
    const frameOne = requestAnimationFrame(() => {
      applyLive();
      frameTwo = requestAnimationFrame(() => {
        applyLive();
        frameThree = requestAnimationFrame(applyLive);
      });
    });

    // Also kick a few invalidates so demand-frameloop paints the material change.
    const timers = [16, 32, 48].map((ms) =>
      window.setTimeout(() => {
        applyLive();
      }, ms),
    );

    return () => {
      cancelAnimationFrame(frameOne);
      cancelAnimationFrame(frameTwo);
      cancelAnimationFrame(frameThree);
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [invalidate, isolatedScene, src, xRayMode]);

  useEffect(() => {
    selectionTransitioning.current = setSelectionTargets(
      selectionMaterials.current,
      selectedStructure ?? null,
    );
    invalidate();
  }, [invalidate, selectedStructure, src]);

  useFrame((state, delta) => {
    let needsAnotherFrame = false;

    // Re-assert X-Ray for several frames after toggle / model load.
    if (xRayAssertFrames.current > 0) {
      applyXRayToObject(modelGeometry.current, xRayEnabled.current);
      xRayAssertFrames.current -= 1;
      needsAnotherFrame = true;
    }

    if (selectionTransitioning.current) {
      let transitionComplete = true;

      selectionMaterials.current.forEach((materialState) => {
        const targetColor = materialState.highlighted && materialState.color
          ? materialState.color.clone().lerp(SELECTED_COLOR, HIGHLIGHT_COLOR_MIX)
          : materialState.color;
        const targetEmissive = materialState.highlighted
          ? (materialState.emissive ?? new Color(0x000000))
              .clone()
              .lerp(SELECTED_EMISSIVE, HIGHLIGHT_EMISSIVE_MIX)
          : materialState.emissive;
        const targetEmissiveIntensity = materialState.highlighted
          ? Math.max(
              materialState.emissiveIntensity ?? 0,
              HIGHLIGHT_EMISSIVE_INTENSITY,
            )
          : materialState.emissiveIntensity;

        if (
          targetColor &&
          materialState.material.color &&
          !dampColor(materialState.material.color, targetColor, delta)
        ) {
          transitionComplete = false;
        }

        if (
          targetEmissive &&
          materialState.material.emissive &&
          !dampColor(materialState.material.emissive, targetEmissive, delta)
        ) {
          transitionComplete = false;
        }

        if (targetEmissiveIntensity !== undefined) {
          materialState.material.emissiveIntensity = MathUtils.damp(
            materialState.material.emissiveIntensity ?? 0,
            targetEmissiveIntensity,
            HIGHLIGHT_TRANSITION_SPEED,
            delta,
          );

          if (
            Math.abs(
              materialState.material.emissiveIntensity - targetEmissiveIntensity,
            ) > TRANSITION_EPSILON
          ) {
            transitionComplete = false;
          } else {
            materialState.material.emissiveIntensity = targetEmissiveIntensity;
          }
        }
      });

      selectionTransitioning.current = !transitionComplete;
      needsAnotherFrame ||= !transitionComplete;
    }

    if (needsAnotherFrame) {
      state.invalidate();
    }
  });

  return (
    <Center cacheKey={src} precise>
      <Resize precise>
        {/*
          Isolated scene already carries the glTF root transform.
          Parent group is only a stable ref target for scale / X-Ray traversal.
        */}
        <group ref={modelGeometry}>
          <primitive object={isolatedScene} />
        </group>
      </Resize>
    </Center>
  );
}

export function preloadModel(src: string) {
  useGLTF.preload(src, true, true);
}

export function clearModel(src: string) {
  isolatedSceneCache.delete(src);
  useGLTF.clear(src);
}

export default memo(Model);
