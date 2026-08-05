import dynamic from "next/dynamic";

import "./model-viewer.css";

import type { ModelViewerProps } from "./types";

const ModelViewerClient = dynamic(() => import("./ModelViewerClient"), {
  loading: () => null,
});

export default function ModelViewer(props: ModelViewerProps) {
  return <ModelViewerClient {...props} />;
}

export type { ModelViewerProps } from "./types";
