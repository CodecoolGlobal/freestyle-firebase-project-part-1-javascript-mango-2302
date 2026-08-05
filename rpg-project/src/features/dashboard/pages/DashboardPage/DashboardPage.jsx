import { useEffect, useState } from "react";

import PageTitle from "../../../../components/PageTitle";
import DashboardStats from "../../components/DashboardStats";
import { getDashboardData } from "../../services/dashboardService";
import "./DashboardPage.css";

const initialDashboardData = {
  characters: [],
  dungeons: [],
  quests: [],
  enemies: [],
  bosses: [],
  items: [],
};

function DashboardPage() {
  const [dashboardData, setDashboardData] = useState(initialDashboardData);

  useEffect(() => {
    async function loadDashboardData() {
      const data = await getDashboardData();

      setDashboardData(data);
    }

    loadDashboardData();
  }, []);

  return (
    <section className="dashboard-page">
      <PageTitle
        title="Dashboard"
        description="Overview of your dungeon management system."
      />

      <DashboardStats
        characters={dashboardData.characters}
        dungeons={dashboardData.dungeons}
        quests={dashboardData.quests}
        enemies={dashboardData.enemies}
        bosses={dashboardData.bosses}
        items={dashboardData.items}
      />
    </section>
  );
}

export default DashboardPage;
