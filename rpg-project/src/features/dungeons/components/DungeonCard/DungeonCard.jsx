import { Link } from "react-router-dom";
import { getDungeonImage } from "../../utils/dungeonImages.js";

function DungeonCard({ dungeon }) {
  const dungeonImage = getDungeonImage(dungeon.name);

  return (
    <article className="dungeon-card">
      {dungeonImage && (
        <img
          className="dungeon-card-image"
          src={dungeonImage}
          alt={`${dungeon.name} dungeon`}
        />
      )}

      <h2>{dungeon.name}</h2>

      <p>Difficulty: {dungeon.difficulty}</p>
      <p>Required level: {dungeon.requiredLevel}</p>

      <div>
        <p>Gold reward: {dungeon.rewardGold}</p>
        <p>XP reward: {dungeon.rewardXp}</p>
      </div>

      <Link to={`/dungeons/${dungeon.firebaseId}`}>View details</Link>
    </article>
  );
}

export default DungeonCard;
