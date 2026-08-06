import { useEffect, useState } from "react";

import LoadingSpinner from "../../../../components/LoadingSpinner";
import DashboardEmptyState from "../../components/DashboardEmptyState";
import DashboardHero from "../../components/DashboardHero";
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
      <DashboardHero
        characterCount={dashboardData.characters.length}
        availableDungeonCount={dashboardSummary.availableDungeons}
      />

      {isLoading && <LoadingSpinner />}

      {!isLoading && errorMessage && (
        <div className="dashboard-error" role="alert">
          <p className="dashboard-error-eyebrow">Connection interrupted</p>
          <h2>The command hall could not be opened</h2>
          <p>{errorMessage}</p>
        </div>
      )}

      {!isLoading && !errorMessage && !hasDashboardData && <DashboardEmptyState />}

      {!isLoading && !errorMessage && hasDashboardData && (
        <div className="dashboard-content-reveal">
          <DashboardStats dashboardData={dashboardData} />
          <DashboardSummary summary={dashboardSummary} />
        </div>
      )}
    </section>
  );
}

export default DashboardPage;
