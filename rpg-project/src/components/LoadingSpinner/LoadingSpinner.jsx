import "./LoadingSpinner.css";

function LoadingSpinner({ message = "Loading dashboard..." }) {
  return (
    <div className="loading-spinner-container" role="status" aria-live="polite">
      <div className="loading-spinner" aria-hidden="true" />
      <p>{message}</p>
    </div>
  );
}

export default LoadingSpinner;
