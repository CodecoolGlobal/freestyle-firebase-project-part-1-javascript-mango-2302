import "./DashboardSummary.css";

function DashboardSummary({ summary }) {
  const {
    totalGold,
    averageLevel,
    completedQuests,
    totalQuests,
    availableDungeons,
    totalDungeons,
    highestLevelCharacter,
  } = summary;

  const summaryItems = [
    {
      label: "Total Gold",
      value: totalGold.toLocaleString(),
      icon: "💰",
    },
    {
      label: "Average Level",
      value: averageLevel.toFixed(1),
      icon: "⭐",
    },
    {
      label: "Completed Quests",
      value: `${completedQuests} / ${totalQuests}`,
      icon: "📜",
    },
    {
      label: "Available Dungeons",
      value: `${availableDungeons} / ${totalDungeons}`,
      icon: "🏰",
    },
  ];

  return (
    <section className="dashboard-summary">
      <div className="dashboard-summary-header">
        <p>Guild overview</p>
        <h2>Dungeon Summary</h2>
      </div>

      <div className="dashboard-summary-grid">
        {summaryItems.map((item) => (
          <article className="dashboard-summary-item" key={item.label}>
            <span className="dashboard-summary-icon" aria-hidden="true">
              {item.icon}
            </span>
            <div>
              <p>{item.label}</p>
              <strong>{item.value}</strong>
            </div>
          </article>
        ))}
      </div>

      <article className="dashboard-featured-character">
        <span aria-hidden="true">⚔️</span>
        <div>
          <p>Highest Level Character</p>
          <strong>
            {highestLevelCharacter
              ? `${highestLevelCharacter.name} — Level ${highestLevelCharacter.level}`
              : "No character data"}
          </strong>
        </div>
      </article>
    </section>
  );
}

export default DashboardSummary;
