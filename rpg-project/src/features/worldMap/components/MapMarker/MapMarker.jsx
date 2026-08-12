import { Link } from "react-router-dom";

import "./MapMarker.css";

function MapMarker({ dungeon, position, characterLevel }) {
  const difficultyClass = dungeon.difficulty
    ?.trim()
    .toLowerCase()
    .replaceAll(" ", "-");

  const requiredLevel = Number(dungeon.requiredLevel ?? 0);

  const hasSelectedCharacter =
    characterLevel !== null &&
    characterLevel !== undefined &&
    characterLevel !== "" &&
    Number.isFinite(Number(characterLevel));

  const currentLevel = hasSelectedCharacter ? Number(characterLevel) : 0;
  const isLocked = !hasSelectedCharacter || currentLevel < requiredLevel;
  const missingLevels = Math.max(requiredLevel - currentLevel, 0);
  const levelWord = missingLevels === 1 ? "level" : "levels";

  const markerContent = (
    <>
      <span className="map-marker__pulse" aria-hidden="true" />

      <span className="map-marker__symbol" aria-hidden="true">
        ◆
      </span>

      <article className="map-marker__tooltip">
        <p className="map-marker__difficulty">{dungeon.difficulty}</p>

        <h2>{dungeon.name}</h2>

        <p>Required level: {requiredLevel}</p>

        <div className="map-marker__rewards">
          <span>Gold: {dungeon.rewardGold}</span>
          <span>XP: {dungeon.rewardXp}</span>
        </div>

        {isLocked ? (
          <p className="map-marker__locked-message">
            {!hasSelectedCharacter
              ? "Select a character to check availability."
              : `Locked: your character is level ${currentLevel}. Gain ${missingLevels} more ${levelWord} to enter.`}
          </p>
        ) : (
          <span className="map-marker__details">View dungeon →</span>
        )}
      </article>
    </>
  );

  return (
    <div
      className={`map-marker map-marker--${difficultyClass} ${
        isLocked ? "map-marker--locked" : ""
      }`}
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
      }}
    >
      {isLocked ? (
        <div
          className="map-marker__link map-marker__link--locked"
          aria-label={`${dungeon.name} is locked. Required level: ${requiredLevel}`}
          aria-disabled="true"
          tabIndex={0}
        >
          {markerContent}
        </div>
      ) : (
        <Link
          className="map-marker__link"
          to={`/dungeons/${dungeon.firebaseId}`}
          state={{ from: "world-map" }}
          aria-label={`View ${dungeon.name} dungeon`}
        >
          {markerContent}
        </Link>
      )}
    </div>
  );
}

export default MapMarker;
