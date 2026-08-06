import runeIcon from "../../assets/icons/dashboard/rune.svg";

import "./LoadingSpinner.css";

function LoadingSpinner({ message = "Opening the command hall..." }) {
  return (
    <div className="loading-spinner-container" role="status" aria-live="polite">
      <div className="loading-rune" aria-hidden="true">
        <span />
        <img src={runeIcon} alt="" />
      </div>
      <p>{message}</p>
    </div>
  );
}

export default LoadingSpinner;
