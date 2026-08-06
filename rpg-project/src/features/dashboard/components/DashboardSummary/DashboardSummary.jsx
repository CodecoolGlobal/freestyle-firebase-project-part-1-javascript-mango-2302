import "./DashboardSummary.css";

function DashboardSummary({ summary }) {
  const {
    totalGold,
    averageLevel,
    completedQuests,
    totalQuests,
    highestLevelCharacter,
  } = summary;

  return (
    <section className="dashboard-summary">
      <div className="dashboard-summary-header">
        <p>Guild overview</p>
        <h2>Dungeon Summary</h2>
      </div>

      <div className="dashboard-summary-grid">
        <article className="dashboard-summary-item">
          <span className="dashboard-summary-icon">💰</span>

          <div>
            <p>Total Gold</p>
            <strong>{totalGold.toLocaleString()}</strong>
          </div>
        </article>

        <article className="dashboard-summary-item">
          <span className="dashboard-summary-icon">⭐</span>

          <div>
            <p>Average Level</p>
            <strong>{averageLevel.toFixed(1)}</strong>
          </div>
        </article>

        <article className="dashboard-summary-item">
          <span className="dashboard-summary-icon">📜</span>

          <div>
            <p>Completed Quests</p>
            <strong>
              {completedQuests} / {totalQuests}
            </strong>
          </div>
        </article>

        <article className="dashboard-summary-item">
          <span className="dashboard-summary-icon">⚔️</span>

          <div>
            <p>Highest Level Character</p>

            <strong>
              {highestLevelCharacter
                ? `${highestLevelCharacter.name} — Level ${highestLevelCharacter.level}`
                : "No character data"}
            </strong>
          </div>
        </article>
      </div>
    </section>
  );
}

export default DashboardSummary;
