type ErrorFallbackProps = {
  onRetry: () => void;
};

export default function ErrorFallback({ onRetry }: ErrorFallbackProps) {
  return (
    <div className="pa-model-viewer__state pa-model-viewer__error" role="alert">
      <svg
        aria-hidden="true"
        className="pa-model-viewer__error-icon"
        viewBox="0 0 24 24"
      >
        <path d="M12 3.5 21 19H3L12 3.5Z" />
        <path d="M12 9v4.5" />
        <circle cx="12" cy="16.8" r=".7" />
      </svg>
      <p>Unable to load this 3D model.</p>
      <button type="button" onClick={onRetry}>
        Try again
      </button>
    </div>
  );
}
