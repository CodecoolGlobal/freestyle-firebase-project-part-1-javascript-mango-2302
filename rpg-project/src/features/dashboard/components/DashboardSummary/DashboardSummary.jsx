import availableIcon from "../../../../assets/icons/dashboard/available.svg";
import championIcon from "../../../../assets/icons/dashboard/champion.svg";
import completedIcon from "../../../../assets/icons/dashboard/completed.svg";
import goldIcon from "../../../../assets/icons/dashboard/gold.svg";
import levelIcon from "../../../../assets/icons/dashboard/level.svg";
import DashboardIcon from "../DashboardIcon";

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
    { label: "Total Gold", value: totalGold.toLocaleString(), icon: goldIcon },
    { label: "Average Level", value: averageLevel.toFixed(1), icon: levelIcon },
    {
      label: "Completed Quests",
      value: `${completedQuests} / ${totalQuests}`,
      icon: completedIcon,
    },
    {
      label: "Available Dungeons",
      value: `${availableDungeons} / ${totalDungeons}`,
      icon: availableIcon,
    },
  ];

  return (
    <section className="dashboard-summary">
      <div className="dashboard-summary-header">
        <div>
          <p>Guild performance</p>
          <h2>Expedition readiness</h2>
        </div>
        <span>Calculated from current records</span>
      </div>

      <div className="dashboard-summary-grid">
        {summaryItems.map((item) => (
          <article className="dashboard-summary-item" key={item.label}>
            <DashboardIcon src={item.icon} size="small" />
            <div>
              <p>{item.label}</p>
              <strong>{item.value}</strong>
            </div>
          </article>
        ))}
      </div>

      <article className="dashboard-featured-character">
        <DashboardIcon src={championIcon} size="medium" />
        <div>
          <p>Guild Champion</p>
          <strong>
            {highestLevelCharacter
              ? `${highestLevelCharacter.name} — Level ${highestLevelCharacter.level}`
              : "No character data"}
          </strong>
          <span>The most advanced adventurer currently serving the guild.</span>
        </div>
      </article>
    </section>
  );
}

export default DashboardSummary;
