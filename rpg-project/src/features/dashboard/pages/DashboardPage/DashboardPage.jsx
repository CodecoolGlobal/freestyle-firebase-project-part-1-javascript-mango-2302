import { useEffect, useState } from "react";

import LoadingSpinner from "../../../../components/LoadingSpinner/LoadingSpinner.jsx";
import PageTitle from "../../../../components/PageTitle";

import DashboardStats from "../../components/DashboardStats";
import DashboardSummary from "../../components/DashboardSummary";

import { getDashboardData } from "../../services/dashboardService";
import { createDashboardSummary } from "../../utils/createDashboardSummary";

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
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function loadDashboardData() {
      try {
        const data = await getDashboardData();

        setDashboardData(data);
      } catch (error) {
        console.error(error);

        setErrorMessage("Unable to load dashboard.");
      } finally {
        setIsLoading(false);
      }
    }

    loadDashboardData();
  }, []);

  const dashboardSummary = createDashboardSummary({
    characters: dashboardData.characters,
    quests: dashboardData.quests,
  });

  if (isLoading) {
    return (
      <section className="dashboard-page">
        <LoadingSpinner />
      </section>
    );
  }

  if (errorMessage) {
    return (
      <section className="dashboard-page">
        <PageTitle
          title="Dashboard"
          description="Overview of your dungeon management system."
        />

        <p>{errorMessage}</p>
      </section>
    );
  }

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

      <DashboardSummary summary={dashboardSummary} />
    </section>
  );
}

export default DashboardPage;
