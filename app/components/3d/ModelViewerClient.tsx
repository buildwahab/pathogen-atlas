"use client";

import dynamic from "next/dynamic";
import {
  Component,
  type ErrorInfo,
  type ReactNode,
  useCallback,
  useEffect,
  useState,
} from "react";

import ErrorFallback from "./ErrorFallback";
import Loading from "./Loading";
import { clearModel, preloadModel } from "./Model";
import type { ModelViewerProps } from "./types";

const ViewerCanvas = dynamic(() => import("./ViewerCanvas"), {
  loading: () => <Loading />,
  ssr: false,
});

type ViewerErrorBoundaryProps = {
  children: ReactNode;
  fallback: (retry: () => void) => ReactNode;
  model: string;
};

type ViewerErrorBoundaryState = {
  error: Error | null;
};

class ViewerErrorBoundary extends Component<
  ViewerErrorBoundaryProps,
  ViewerErrorBoundaryState
> {
  state: ViewerErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    if (process.env.NODE_ENV !== "production") {
      console.error("The 3D model viewer failed to render.", error, errorInfo);
    }
  }

  componentDidUpdate(previousProps: ViewerErrorBoundaryProps) {
    if (previousProps.model !== this.props.model && this.state.error) {
      this.setState({ error: null });
    }
  }

  retry = () => {
    clearModel(this.props.model);
    this.setState({ error: null });
  };

  render() {
    if (this.state.error) {
      return this.props.fallback(this.retry);
    }

    return this.props.children;
  }
}

export default function ModelViewerClient({
  model,
  className,
  ariaLabel = "Interactive 3D pathogen model",
  preload = false,
  selectedStructure = null,
  xRayMode = false,
  framing = "stage",
}: ModelViewerProps) {
  const [loadedModel, setLoadedModel] = useState<string | null>(null);
  const [resetKey, setResetKey] = useState(0);
  const isLoading = loadedModel !== model;

  const handleLoad = useCallback(() => {
    setLoadedModel(model);
  }, [model]);

  useEffect(() => {
    if (preload) {
      preloadModel(model);
    }
  }, [model, preload]);

  const classes = ["pa-model-viewer", className].filter(Boolean).join(" ");

  return (
    <div
      aria-label={ariaLabel}
      className={classes}
      onDoubleClick={() => setResetKey((key) => key + 1)}
      role="region"
    >
      <ViewerErrorBoundary
        fallback={(retry) => <ErrorFallback onRetry={retry} />}
        model={model}
      >
        <ViewerCanvas
          ariaLabel={ariaLabel}
          framing={framing}
          model={model}
          onLoad={handleLoad}
          resetKey={resetKey}
          selectedStructure={selectedStructure}
          xRayMode={xRayMode}
        />
        {isLoading ? <Loading /> : null}
      </ViewerErrorBoundary>
    </div>
  );
}
