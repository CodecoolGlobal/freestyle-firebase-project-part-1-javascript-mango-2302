import "../DashboardStats.css";

import DashboardStatCard from "../DashboardStatCard";

function DashboardStats({ characters }) {
  return (
    <section className="dashboard-stats">
      <DashboardStatCard
        title="Characters"
        value={characters.length}
        icon="👥"
      />
    </section>
  );
}

export default DashboardStats;
