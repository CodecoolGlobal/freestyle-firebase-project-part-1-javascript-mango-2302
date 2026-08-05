import "./DashboardStatCard.css";

function DashboardStatCard({ stat }) {
  const { title, value, icon } = stat;

  return (
    <article className="dashboard-stat-card">
      <span className="dashboard-stat-icon">{icon}</span>

      <h3>{title}</h3>

      <p>{value}</p>
    </article>
  );
}

export default DashboardStatCard;
