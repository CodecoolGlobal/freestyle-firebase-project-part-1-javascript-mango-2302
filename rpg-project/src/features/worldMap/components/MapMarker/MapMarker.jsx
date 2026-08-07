import { Link } from "react-router-dom";

import "./MapMarker.css";

function MapMarker({ dungeon, position }) {
  const difficultyClass = dungeon.difficulty
    ?.trim()
    .toLowerCase()
    .replaceAll(" ", "-");

  return (
    <div
      className={`map-marker map-marker--${difficultyClass}`}
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
      }}
    >
      <Link
        className="map-marker__link"
        to={`/dungeons/${dungeon.firebaseId}`}
        state={{ from: "world-map" }}
        aria-label={`View ${dungeon.name} dungeon`}
      >
        <span className="map-marker__pulse" aria-hidden="true" />

        <span className="map-marker__symbol" aria-hidden="true">
          ◆
        </span>

        <article className="map-marker__tooltip">
          <p className="map-marker__difficulty">{dungeon.difficulty}</p>

          <h2>{dungeon.name}</h2>

          <p>Required level: {dungeon.requiredLevel}</p>

          <div className="map-marker__rewards">
            <span>Gold: {dungeon.rewardGold}</span>
            <span>XP: {dungeon.rewardXp}</span>
          </div>

          <span className="map-marker__details">View dungeon →</span>
        </article>
      </Link>
    </div>
  );
}

export default MapMarker;
