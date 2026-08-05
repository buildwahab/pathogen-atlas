"use client";

import { useProgress } from "@react-three/drei";

type LoadingProps = {
  label?: string;
};

export default function Loading({ label = "Loading 3D model" }: LoadingProps) {
  const progress = useProgress((state) => state.progress);
  const displayedProgress = Number.isFinite(progress) ? Math.round(progress) : 0;

  return (
    <div
      aria-label={`${label}: ${displayedProgress}%`}
      aria-live="polite"
      className="pa-model-viewer__state pa-model-viewer__loading"
      role="status"
    >
      <span aria-hidden="true" className="pa-model-viewer__spinner" />
      <span>{label}</span>
      <span className="pa-model-viewer__progress">{displayedProgress}%</span>
    </div>
  );
}
