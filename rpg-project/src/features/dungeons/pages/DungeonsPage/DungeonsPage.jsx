import { useEffect, useState } from "react";

import PageTitle from "../../../../components/PageTitle";
import DungeonFilters from "../../components/DungeonFilters/DungeonFilters.jsx";
import DungeonList from "../../components/DungeonList/DungeonList.jsx";
import { getDungeons } from "../../services/dungeonService.js";

import "./DungeonsPage.css";

function DungeonsPage() {
  const [dungeons, setDungeons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");

  useEffect(() => {
    async function loadDungeons() {
      try {
        const dungeonData = await getDungeons();
        setDungeons(dungeonData);
      } catch {
        setError("Failed to load dungeons.");
      } finally {
        setLoading(false);
      }
    }

    loadDungeons();
  }, []);

  const availableDifficulties = [
    ...new Set(dungeons.map((dungeon) => dungeon.difficulty).filter(Boolean)),
  ];

  const filteredDungeons =
    selectedDifficulty === "All"
      ? dungeons
      : dungeons.filter((dungeon) => dungeon.difficulty === selectedDifficulty);

  return (
    <section className="feature-page dungeons-page">
      <PageTitle
        title="Dungeons"
        description="Explore the available dungeons."
      />

      {loading && <p>Loading dungeons...</p>}

      {error && <p role="alert">{error}</p>}

      {!loading && !error && dungeons.length === 0 && <p>No dungeons found.</p>}

      {!loading && !error && dungeons.length > 0 && (
        <>
          <DungeonFilters
            difficulties={availableDifficulties}
            selectedDifficulty={selectedDifficulty}
            onDifficultyChange={setSelectedDifficulty}
          />

          <DungeonList dungeons={filteredDungeons} />
        </>
      )}
    </section>
  );
}

export default DungeonsPage;
