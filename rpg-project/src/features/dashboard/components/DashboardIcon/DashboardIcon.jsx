import "./DashboardIcon.css";

function DashboardIcon({ src, alt = "", size = "medium" }) {
  return (
    <span
      className={`dashboard-icon dashboard-icon-${size}`}
      aria-hidden={alt ? undefined : "true"}
    >
      <img src={src} alt={alt} />
    </span>
  );
}

export default DashboardIcon;
