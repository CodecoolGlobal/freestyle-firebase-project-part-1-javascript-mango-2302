import BossCard from "../BossCard/BossCard.jsx";
import EnemyCard from "../EnemyCard/EnemyCard.jsx";
import { getDungeonImage } from "../../utils/dungeonImages.js";

function DungeonDetails({ dungeon, enemies }) {
  const regularEnemies = enemies.filter((enemy) => !enemy.isBoss);

  const boss = enemies.find((enemy) => enemy.isBoss);

  const difficultyClass = dungeon.difficulty?.toLowerCase() ?? "unknown";
  const dungeonImage = getDungeonImage(dungeon.name);

  return (
    <article className="dungeon-details">
      <section className="dungeon-overview">
        {dungeonImage && (
          <img
            className="dungeon-detail-image"
            src={dungeonImage}
            alt={`${dungeon.name} dungeon`}
          />
        )}

        <div className="dungeon-meta">
          <span className={`difficulty-badge difficulty-${difficultyClass}`}>
            {dungeon.difficulty}
          </span>

          <span className="level-badge">Level {dungeon.requiredLevel}+</span>
        </div>

        {dungeon.description && (
          <p className="dungeon-description">{dungeon.description}</p>
        )}

        <div className="reward-list" aria-label="Dungeon rewards">
          <div className="reward-item">
            <span>Gold reward</span>
            <strong>{dungeon.rewardGold}</strong>
          </div>

          <div className="reward-item">
            <span>XP reward</span>
            <strong>{dungeon.rewardXp}</strong>
          </div>
        </div>
      </section>

      <section className="encounter-section">
        <div className="encounter-heading">
          <div>
            <p className="section-label">Dungeon forces</p>
            <h2>Enemies</h2>
          </div>

          <span className="enemy-count">{regularEnemies.length}</span>
        </div>

        {regularEnemies.length === 0 ? (
          <p>No regular enemies found for this dungeon.</p>
        ) : (
          <div className="enemy-list">
            {regularEnemies.map((enemy) => (
              <EnemyCard key={enemy.firebaseId} enemy={enemy} />
            ))}
          </div>
        )}
      </section>

      {boss ? (
        <section className="boss-section">
          <BossCard boss={boss} />
        </section>
      ) : (
        <p className="no-boss-message">No boss assigned to this dungeon.</p>
      )}
    </article>
  );
}

export default DungeonDetails;
