import DashboardStatCard from "../DashboardStatCard";

import "./DashboardStats.css";

function DashboardStats({
  characters,
  dungeons,
  quests,
  enemies,
  bosses,
  items,
}) {
  const stats = [
    {
      title: "Characters",
      value: characters.length,
      icon: "👥",
    },
    {
      title: "Dungeons",
      value: dungeons.length,
      icon: "🏰",
    },
    {
      title: "Quests",
      value: quests.length,
      icon: "📜",
    },
    {
      title: "Enemies",
      value: enemies.length,
      icon: "👹",
    },
    {
      title: "Bosses",
      value: bosses.length,
      icon: "👑",
    },
    {
      title: "Items",
      value: items.length,
      icon: "🎒",
    },
  ];

  return (
    <section className="dashboard-stats">
      {stats.map((stat) => (
        <DashboardStatCard key={stat.title} stat={stat} />
      ))}
    </section>
  );
}

export default DashboardStats;
