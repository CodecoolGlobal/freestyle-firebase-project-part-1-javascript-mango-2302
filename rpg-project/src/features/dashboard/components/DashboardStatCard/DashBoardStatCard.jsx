import { Link } from "react-router-dom";

import "./DashboardStatCard.css";

function DashboardStatCard({ stat }) {
  const { title, value, icon, path } = stat;

  const content = (
    <>
      <span className="dashboard-stat-icon" aria-hidden="true">
        {icon}
      </span>
      <h3>{title}</h3>
      <p>{value}</p>
    </>
  );

  if (path) {
    return (
      <Link className="dashboard-stat-card dashboard-stat-card-link" to={path}>
        {content}
      </Link>
    );
  }

  return <article className="dashboard-stat-card">{content}</article>;
}

export default DashboardStatCard;
