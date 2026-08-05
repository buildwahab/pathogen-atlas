"use client";

import { useState } from "react";

import { ModelViewer } from "@/components/3d";
import type { PathogenMetadata } from "@/data/pathogens";

export default function LessonViewer({ pathogen }: { pathogen: PathogenMetadata }) {
  const [xRayMode, setXRayMode] = useState(false);

  return (
    <section className="lesson-viewer-section lesson-section" aria-labelledby="viewer-title">
      <div className="lesson-section-heading lesson-viewer-heading">
        <div><span>01 · Specimen</span><h2 id="viewer-title">Explore the virion</h2><p>Rotate the specimen, inspect its form, and shift into X-Ray mode.</p></div>
        <div className="lesson-view-toggle" role="group" aria-label="Specimen view mode">
          <button type="button" aria-pressed={!xRayMode} className={!xRayMode ? "active" : ""} onClick={() => setXRayMode(false)}>3D</button>
          <button type="button" aria-pressed={xRayMode} className={xRayMode ? "active" : ""} onClick={() => setXRayMode(true)}>X-Ray</button>
        </div>
      </div>
      <div className="lesson-viewer-frame">
        <div className="lesson-viewer-glow" />
        <ModelViewer ariaLabel={`Interactive 3D model of ${pathogen.name}`} className="lesson-model-viewer" model={pathogen.model} xRayMode={xRayMode} />
        <div className="lesson-viewer-meta"><span>Drag to rotate</span><span>Scroll or pinch to zoom</span><span>Double-click to reset</span></div>
      </div>
    </section>
  );
}