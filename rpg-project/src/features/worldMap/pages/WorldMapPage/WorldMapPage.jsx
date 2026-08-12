import { useEffect, useState } from "react";

import PageTitle from "../../../../components/PageTitle";
import WorldMap from "../../components/WorldMap/WorldMap.jsx";
import { getDungeons } from "../../../dungeons/services/dungeonService.js";

import "./WorldMapPage.css";

function WorldMapPage() {
  const [dungeons, setDungeons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Ideiglenes tesztérték. Feltöltés előtt lecseréljük
  // a másik funkció által kiválasztott karakter szintjére.
  const [testCharacterLevel, setTestCharacterLevel] = useState(1);

  useEffect(() => {
    async function loadDungeons() {
      try {
        const dungeonData = await getDungeons();
        setDungeons(dungeonData);
      } catch {
        setError("Failed to load the world map.");
      } finally {
        setLoading(false);
      }
    }

    loadDungeons();
  }, []);

  return (
    <section className="feature-page world-map-page">
      <PageTitle
        title="World Map"
        description="Explore the realm and discover its dangerous dungeons."
      />

      <div className="world-map-page__test-controls">
        <label htmlFor="test-character-level">
          Temporary test character level:
        </label>

        <input
          id="test-character-level"
          type="number"
          min="1"
          max="100"
          value={testCharacterLevel}
          onChange={(event) =>
            setTestCharacterLevel(Math.max(1, Number(event.target.value) || 1))
          }
        />

        <span>This test control will be removed before upload.</span>
      </div>

      {loading && (
        <p className="world-map-page__status">Loading world map...</p>
      )}

      {error && (
        <p className="world-map-page__status" role="alert">
          {error}
        </p>
      )}

      {!loading && !error && dungeons.length === 0 && (
        <p className="world-map-page__status">No dungeons found.</p>
      )}

      {!loading && !error && dungeons.length > 0 && (
        <WorldMap dungeons={dungeons} characterLevel={testCharacterLevel} />
      )}
    </section>
  );
}

export default WorldMapPage;
