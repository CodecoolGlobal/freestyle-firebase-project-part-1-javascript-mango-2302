import "./DashboardEmptyState.css";

function DashboardEmptyState() {
  return (
    <section className="dashboard-empty-state">
      <span aria-hidden="true">🏰</span>
      <h2>No dungeon data available</h2>
      <p>Import the RPG data into Firebase to populate the dashboard.</p>
    </section>
  );
}

export default DashboardEmptyState;
