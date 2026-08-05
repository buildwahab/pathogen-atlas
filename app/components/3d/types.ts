/** How the virus is framed in the canvas. */
export type ModelFraming = "stage" | "centered";

export type ModelViewerProps = {
  model: string;
  className?: string;
  ariaLabel?: string;
  preload?: boolean;
  selectedStructure?: string | null;
  xRayMode?: boolean;
  /**
   * `stage` — shifted up slightly for the homepage pedestal.
   * `centered` — fully centered (compare / free viewers).
   */
  framing?: ModelFraming;
};

export type ViewerCanvasProps = Pick<
  ModelViewerProps,
  | "model"
  | "ariaLabel"
  | "selectedStructure"
  | "xRayMode"
  | "framing"
> & {
  onLoad: () => void;
  resetKey: number;
};
