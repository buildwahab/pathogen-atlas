"use client";

import { OrbitControls, useBounds } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useLayoutEffect, useRef, useState } from "react";
import { MOUSE, PerspectiveCamera, TOUCH, Vector3 } from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";

import type { ModelFraming } from "./types";

type CameraControllerProps = {
  framingKey: string;
  resetKey: number;
  framing?: ModelFraming;
};

/*
  Homepage stage: middle ground — above the pedestal ring, full crown visible.
*/
const STAGE_VERTICAL_VIEW_OFFSET_RATIO = 0.12;
const STAGE_ADDITIONAL_VERTICAL_VIEW_OFFSET_PX = 36;

/** Mobile (≤768px). */
const MOBILE_MAX_WIDTH_PX = 768;
const MOBILE_VERTICAL_VIEW_OFFSET_RATIO = 0.07;
const MOBILE_ADDITIONAL_VERTICAL_VIEW_OFFSET_PX = 18;

/** Compare / free viewers: keep the virus centered in the square frame. */
const CENTERED_VERTICAL_VIEW_OFFSET_RATIO = 0.02;
const CENTERED_ADDITIONAL_VERTICAL_VIEW_OFFSET_PX = 0;

function getVerticalViewOffset(
  height: number,
  isMobile: boolean,
  framing: ModelFraming,
): number {
  if (framing === "centered") {
    return (
      height * CENTERED_VERTICAL_VIEW_OFFSET_RATIO +
      CENTERED_ADDITIONAL_VERTICAL_VIEW_OFFSET_PX
    );
  }

  if (isMobile) {
    return (
      height * MOBILE_VERTICAL_VIEW_OFFSET_RATIO +
      MOBILE_ADDITIONAL_VERTICAL_VIEW_OFFSET_PX
    );
  }

  return (
    height * STAGE_VERTICAL_VIEW_OFFSET_RATIO +
    STAGE_ADDITIONAL_VERTICAL_VIEW_OFFSET_PX
  );
}

/**
 * Snap the camera to a fitted framing immediately (no Bounds lerp).
 * Prevents the first-frame crop → drop on desktop when switching viruses.
 */
function snapCameraToBounds(
  camera: PerspectiveCamera,
  controls: OrbitControlsImpl | null,
  center: Vector3,
  distance: number,
  lockedTarget: Vector3,
) {
  const direction = new Vector3()
    .subVectors(camera.position, center)
    .normalize();

  if (direction.lengthSq() < 1e-8) {
    direction.set(0, 0, 1);
  }

  camera.position.copy(center).addScaledVector(direction, distance);
  camera.up.set(0, 1, 0);
  camera.lookAt(center);
  camera.updateMatrixWorld();
  camera.updateProjectionMatrix();

  lockedTarget.copy(center);

  if (controls) {
    controls.target.copy(center);
    controls.update();
  }
}

export default function CameraController({
  framingKey,
  resetKey,
  framing = "stage",
}: CameraControllerProps) {
  const bounds = useBounds();
  const camera = useThree((state) => state.camera);
  const invalidate = useThree((state) => state.invalidate);
  const { height, width } = useThree((state) => state.size);
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const lockedTarget = useRef(new Vector3(0, 0, 0));
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia(`(max-width: ${MOBILE_MAX_WIDTH_PX}px)`).matches
      : false,
  );

  useLayoutEffect(() => {
    const media = window.matchMedia(`(max-width: ${MOBILE_MAX_WIDTH_PX}px)`);
    const sync = () => setIsMobile(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  // Layout effect: frame before paint so the virus never appears cropped at the top.
  useLayoutEffect(() => {
    if (!(camera instanceof PerspectiveCamera)) {
      return;
    }

    const offsetY = getVerticalViewOffset(height, isMobile, framing);

    if (offsetY > 0.5) {
      camera.setViewOffset(width, height, 0, offsetY, width, height);
    } else {
      // Fully clear any previous stage offset (e.g. after navigating from home).
      camera.clearViewOffset();
    }
    camera.updateProjectionMatrix();

    // Fit framing only — do not Bounds.clip() (that crops the model on zoom).
    bounds.refresh().reset().fit();

    const { center, distance } = bounds.getSize();
    snapCameraToBounds(
      camera,
      controlsRef.current,
      center,
      distance,
      lockedTarget.current,
    );

    // Allow zoom-in ~2.5× and zoom-out ~1.6× around the fitted distance,
    // always orbiting the model center (no pan = stays in the middle of the box).
    const controls = controlsRef.current;
    if (controls) {
      controls.minDistance = Math.max(distance * 0.38, 0.08);
      controls.maxDistance = distance * 1.65;
      controls.update();
    }

    // Near/far from fitted distance without clipping the mesh when zoomed.
    camera.near = Math.max(distance / 200, 0.01);
    camera.far = distance * 40;
    camera.updateProjectionMatrix();

    invalidate();

    // OrbitControls / Bounds may settle one frame later — snap again so the
    // first painted frame and the next frame both use the final framing.
    const frameId = requestAnimationFrame(() => {
      const next = bounds.getSize();
      snapCameraToBounds(
        camera,
        controlsRef.current,
        next.center,
        next.distance,
        lockedTarget.current,
      );
      if (controlsRef.current) {
        controlsRef.current.minDistance = Math.max(next.distance * 0.38, 0.08);
        controlsRef.current.maxDistance = next.distance * 1.65;
        controlsRef.current.update();
      }
      invalidate();
    });

    return () => cancelAnimationFrame(frameId);
  }, [
    bounds,
    camera,
    framing,
    framingKey,
    height,
    invalidate,
    isMobile,
    resetKey,
    width,
  ]);

  // Hard-lock the orbit target every frame so pan / touch drift cannot move it.
  useFrame(() => {
    const controls = controlsRef.current;
    if (!controls) return;

    if (!controls.target.equals(lockedTarget.current)) {
      controls.target.copy(lockedTarget.current);
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      dampingFactor={0.08}
      enableDamping
      enablePan={false}
      enableRotate
      enableZoom
      makeDefault
      // Limits refined after fit; keep safe defaults until then.
      minDistance={0.15}
      maxDistance={12}
      minPolarAngle={Math.PI / 2 - Math.PI / 10}
      maxPolarAngle={Math.PI / 2 + Math.PI / 10}
      mouseButtons={{
        LEFT: MOUSE.ROTATE,
        MIDDLE: MOUSE.DOLLY,
        RIGHT: MOUSE.DOLLY,
      }}
      touches={{
        ONE: TOUCH.ROTATE,
        TWO: TOUCH.DOLLY_PAN,
      }}
      regress
      rotateSpeed={0.65}
      screenSpacePanning={false}
      zoomSpeed={0.85}
      zoomToCursor={false}
    />
  );
}
