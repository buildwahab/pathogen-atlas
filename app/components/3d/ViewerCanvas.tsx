"use client";

import { Bounds, Preload } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { memo, Suspense } from "react";

import CameraController from "./CameraController";
import Model from "./Model";
import type { ViewerCanvasProps } from "./types";

function ViewerCanvas({
  model,
  onLoad,
  resetKey,
  selectedStructure,
  xRayMode,
  framing = "stage",
}: ViewerCanvasProps) {
  // Slightly tighter margin + larger model scale ≈ +15% on-screen size.
  const boundsMargin = framing === "centered" ? 1.28 : 1.75;

  return (
    <Canvas
      camera={{ fov: 42, near: 0.01, far: 1000, position: [0, 0, 5] }}
      dpr={[1, 1.75]}
      frameloop="demand"
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      performance={{ min: 0.5 }}
      style={{ width: "100%", height: "100%", display: "block" }}
    >
      <ambientLight intensity={0.55} />
      <hemisphereLight args={["#fff7ed", "#c8d4df", 1.6]} />
      <directionalLight
        color="#fff3e6"
        intensity={2.4}
        name="keyLight"
        position={[4, 6, 5]}
      />
      <directionalLight
        color="#e8f1ff"
        intensity={1.8}
        name="fillLight"
        position={[-4, 3, 4]}
      />
      <directionalLight
        color="#d7e7ff"
        intensity={1.45}
        name="rimLight"
        position={[-5, 2, -4]}
      />
      <directionalLight
        color="#fff8ef"
        intensity={1.05}
        name="backFillLight"
        position={[4, -2, -5]}
      />

      <Suspense fallback={null}>
        {/*
          No Bounds `clip` — clipping caused the virus to get cut off in the
          square when zooming 10–20%. Fit still frames the initial view.
        */}
        <Bounds
          fit
          interpolateFunc={() => 1}
          margin={boundsMargin}
          maxDuration={0.001}
          observe
        >
          <Model
            onLoad={onLoad}
            selectedStructure={selectedStructure}
            src={model}
            xRayMode={xRayMode}
          />
          <CameraController
            framing={framing}
            framingKey={model}
            resetKey={resetKey}
          />
        </Bounds>
        <Preload all />
      </Suspense>
    </Canvas>
  );
}

export default memo(ViewerCanvas);
