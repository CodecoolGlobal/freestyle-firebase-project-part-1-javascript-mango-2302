import { useEffect, useState } from "react";

import PageTitle from "../../../../components/PageTitle";
import DashboardStatCard from "../../components/DashboardStatCard";
import { getCharacters } from "../../services/dashboardService";

function DashboardPage() {
  const [characters, setCharacters] = useState([]);

  useEffect(() => {
    async function loadCharacters() {
      console.log("NEW DASHBOARD");

      const data = await getCharacters();

      console.log(data);

      setCharacters(data);
    }

    loadCharacters();
  }, []);

  return (
    <section>
      <PageTitle
        title="Dashboard"
        description="Overview of your dungeon management system."
      />

      <DashboardStatCard
        title="Characters"
        value={characters.length}
        icon="👥"
      />
    </section>
  );
}

export default DashboardPage;
