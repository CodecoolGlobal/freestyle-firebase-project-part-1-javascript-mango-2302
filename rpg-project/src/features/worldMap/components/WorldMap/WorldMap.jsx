import worldMapImage from "../../../../assets/backgrounds/dark-fantasy-world-map.png";
import MapMarker from "../MapMarker/MapMarker.jsx";
import { getMapPosition } from "../../data/mapPositions.js";

import "./WorldMap.css";

function WorldMap({ dungeons, characterLevel }) {
  return (
    <section className="world-map" aria-label="Dungeon world map">
      <img
        className="world-map__image"
        src={worldMapImage}
        alt="Dark fantasy world map showing the dungeon regions"
        width="1586"
        height="992"
      />

      <div className="world-map__markers">
        {dungeons.map((dungeon) => {
          const position = getMapPosition(dungeon.name);

          if (!position) {
            return null;
          }

          return (
            <MapMarker
              key={dungeon.firebaseId}
              dungeon={dungeon}
              position={position}
              characterLevel={characterLevel}
            />
          );
        })}
      </div>
    </section>
  );
}

export default WorldMap;
