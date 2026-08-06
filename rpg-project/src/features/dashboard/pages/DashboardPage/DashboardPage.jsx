import { useEffect, useState } from "react";

import LoadingSpinner from "../../../../components/LoadingSpinner";
import PageTitle from "../../../../components/PageTitle";

import DashboardEmptyState from "../../components/DashboardEmptyState";
import DashboardStats from "../../components/DashboardStats";
import DashboardSummary from "../../components/DashboardSummary";
import { getDashboardData } from "../../services/dashboardService.js";
import { createDashboardSummary } from "../../utils/createDashboardSummary.js";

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
        setErrorMessage("");
        const data = await getDashboardData();
        setDashboardData(data);
      } catch (error) {
        console.error("Unable to load dashboard:", error);
        setErrorMessage("Unable to load dashboard. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    }

    loadDashboardData();
  }, []);

  const hasDashboardData = Object.values(dashboardData).some(
    (collection) => collection.length > 0,
  );

  const dashboardSummary = createDashboardSummary({
    characters: dashboardData.characters,
    quests: dashboardData.quests,
    dungeons: dashboardData.dungeons,
  });

  return (
    <section className="dashboard-page">
      <PageTitle
        title="Dashboard"
        description="Overview of your dungeon management system."
      />

      {isLoading && <LoadingSpinner />}

      {!isLoading && errorMessage && (
        <div className="dashboard-error" role="alert">
          <h2>Something went wrong</h2>
          <p>{errorMessage}</p>
        </div>
      )}

      {!isLoading && !errorMessage && !hasDashboardData && (
        <DashboardEmptyState />
      )}

      {!isLoading && !errorMessage && hasDashboardData && (
        <>
          <DashboardStats dashboardData={dashboardData} />
          <DashboardSummary summary={dashboardSummary} />
        </>
      )}
    </section>
  );
}

export default DashboardPage;
