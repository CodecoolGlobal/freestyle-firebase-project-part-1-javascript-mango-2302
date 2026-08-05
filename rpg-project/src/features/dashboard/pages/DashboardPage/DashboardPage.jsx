import { useEffect, useState } from "react";

import PageTitle from "../../../../components/PageTitle";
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

      <h2>Characters loaded:</h2>

      <p>{characters.length}</p>
    </section>
  );
}

export default DashboardPage;
