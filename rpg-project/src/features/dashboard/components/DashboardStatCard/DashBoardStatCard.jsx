import { Link } from "react-router-dom";

import DashboardIcon from "../DashboardIcon";
import { useCountUp } from "../../hooks/useCountUp.js";

import "./DashboardStatCard.css";

function DashboardStatCard({ stat }) {
  const { title, value, icon, path, description } = stat;
  const animatedValue = useCountUp(value);

  const content = (
    <>
      <DashboardIcon src={icon} size="medium" />
      <div className="dashboard-stat-copy">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      <strong>{animatedValue}</strong>
      {path && <span className="dashboard-stat-action">Explore →</span>}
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
