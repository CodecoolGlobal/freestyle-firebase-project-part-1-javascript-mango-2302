import DashboardStatCard from "../DashboardStatCard";

import "./DashboardStats.css";

function DashboardStats({ dashboardData }) {
  const stats = [
    {
      title: "Characters",
      value: dashboardData.characters.length,
      icon: "👥",
      path: "/characters",
    },
    {
      title: "Dungeons",
      value: dashboardData.dungeons.length,
      icon: "🏰",
      path: "/dungeons",
    },
    {
      title: "Quests",
      value: dashboardData.quests.length,
      icon: "📜",
      path: "/quests",
    },
    {
      title: "Enemies",
      value: dashboardData.enemies.length,
      icon: "👹",
    },
    {
      title: "Bosses",
      value: dashboardData.bosses.length,
      icon: "👑",
    },
    {
      title: "Items",
      value: dashboardData.items.length,
      icon: "🎒",
      path: "/shop",
    },
  ];

  return (
    <section className="dashboard-stats" aria-label="Dashboard statistics">
      {stats.map((stat) => (
        <DashboardStatCard key={stat.title} stat={stat} />
      ))}
    </section>
  );
}

export default DashboardStats;
