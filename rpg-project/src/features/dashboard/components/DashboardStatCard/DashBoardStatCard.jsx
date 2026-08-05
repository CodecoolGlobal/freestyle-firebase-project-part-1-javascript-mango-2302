import "./DashboardStatCard.css";

function DashboardStatCard({ title, value, icon }) {
  return (
    <article className="dashboard-stat-card">
      <span className="dashboard-stat-icon">{icon}</span>

      <h3>{title}</h3>

      <p>{value}</p>
    </article>
  );
}

export default DashboardStatCard;
