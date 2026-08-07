import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";

import PageTitle from "../../../../components/PageTitle";
import DungeonDetails from "../../components/DungeonDetails/DungeonDetails.jsx";
import {
  getDungeonById,
  getEnemiesByDungeonId,
} from "../../services/dungeonService.js";

import "./DungeonDetailsPage.css";

function DungeonDetailsPage() {
  const { dungeonId } = useParams();
  const location = useLocation();

  const [dungeon, setDungeon] = useState(null);
  const [enemies, setEnemies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const openedFromWorldMap = location.state?.from === "world-map";

  useEffect(() => {
    async function loadDungeon() {
      try {
        const dungeonData = await getDungeonById(dungeonId);

        if (!dungeonData) {
          setError("Dungeon not found.");
          return;
        }

        const enemyData = await getEnemiesByDungeonId(dungeonData.id);

        setDungeon(dungeonData);
        setEnemies(enemyData);
      } catch {
        setError("Failed to load dungeon details.");
      } finally {
        setLoading(false);
      }
    }

    loadDungeon();
  }, [dungeonId]);

  return (
    <section className="feature-page dungeon-details-page">
      <nav className="dungeon-back-links" aria-label="Dungeon navigation">
        <Link className="back-to-dungeons" to="/dungeons">
          ← Back to dungeons
        </Link>

        {openedFromWorldMap && (
          <Link className="back-to-map" to="/world-map">
            ← Back to map
          </Link>
        )}
      </nav>

      <PageTitle
        title={dungeon ? dungeon.name : "Dungeon details"}
        description="View the selected dungeon."
      />

      {loading && <p>Loading dungeon details...</p>}

      {error && <p role="alert">{error}</p>}

      {!loading && !error && dungeon && (
        <DungeonDetails dungeon={dungeon} enemies={enemies} />
      )}
    </section>
  );
}

export default DungeonDetailsPage;
