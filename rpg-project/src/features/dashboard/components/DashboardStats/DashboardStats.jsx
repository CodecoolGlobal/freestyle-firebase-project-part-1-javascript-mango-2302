import bossesIcon from "../../../../assets/icons/dashboard/bosses.svg";
import charactersIcon from "../../../../assets/icons/dashboard/characters.svg";
import dungeonsIcon from "../../../../assets/icons/dashboard/dungeons.svg";
import enemiesIcon from "../../../../assets/icons/dashboard/enemies.svg";
import itemsIcon from "../../../../assets/icons/dashboard/items.svg";
import questsIcon from "../../../../assets/icons/dashboard/quests.svg";
import DashboardStatCard from "../DashboardStatCard";

import "./DashboardStats.css";

function DashboardStats({ dashboardData }) {
  const stats = [
    {
      title: "Characters",
      description: "Heroes registered in the guild",
      value: dashboardData.characters.length,
      icon: charactersIcon,
      path: "/characters",
    },
    {
      title: "Dungeons",
      description: "Expeditions awaiting a brave party",
      value: dashboardData.dungeons.length,
      icon: dungeonsIcon,
      path: "/dungeons",
    },
    {
      title: "Quests",
      description: "Contracts available across the realm",
      value: dashboardData.quests.length,
      icon: questsIcon,
      path: "/quests",
    },
    {
      title: "Enemies",
      description: "Known threats in the bestiary",
      value: dashboardData.enemies.length,
      icon: enemiesIcon,
    },
    {
      title: "Bosses",
      description: "Legendary foes guarding rare rewards",
      value: dashboardData.bosses.length,
      icon: bossesIcon,
    },
    {
      title: "Items",
      description: "Weapons, armor and supplies",
      value: dashboardData.items.length,
      icon: itemsIcon,
      path: "/shop",
    },
  ];

  return (
    <section className="dashboard-stats-section" aria-labelledby="dashboard-stats-title">
      <div className="dashboard-section-heading">
        <div>
          <p>Realm intelligence</p>
          <h2 id="dashboard-stats-title">Command overview</h2>
        </div>
        <span>Live Firebase data</span>
      </div>

      <div className="dashboard-stats" aria-label="Dashboard statistics">
        {stats.map((stat) => (
          <DashboardStatCard key={stat.title} stat={stat} />
        ))}
      </div>
    </section>
  );
}

export default DashboardStats;
