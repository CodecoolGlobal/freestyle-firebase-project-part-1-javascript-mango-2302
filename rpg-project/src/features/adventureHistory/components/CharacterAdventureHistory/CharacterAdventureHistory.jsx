import { calculateLifetimeStats } from "../../utils/calculateLifetimeStats.js";
import { getCharacterBackstory } from "../../utils/getCharacterBackstory.js";

import "./CharacterAdventureHistory.css";

function CharacterAdventureHistory({ character, adventures = [] }) {
  const stats = calculateLifetimeStats(adventures);

  const sortedAdventures = [...adventures].sort(
    (first, second) =>
      new Date(second.completedAt) - new Date(first.completedAt),
  );

  return (
    <article className="character-history">
      <header className="character-history__header">
        <p className="character-history__eyebrow">Chronicle of the fallen</p>
        <h2>{character.name}</h2>
        <p>
          {character.class} · Level {character.level}
        </p>
        <blockquote>{getCharacterBackstory(character)}</blockquote>
      </header>

      <section aria-labelledby={`lifetime-stats-${character.id}`}>
        <h3 id={`lifetime-stats-${character.id}`}>Lifetime statistics</h3>

        <div className="character-history__stats">
          <div>
            <span>Adventures</span>
            <strong>{stats.totalAdventures}</strong>
          </div>

          <div>
            <span>Victories</span>
            <strong>{stats.victories}</strong>
          </div>

          <div>
            <span>Defeats</span>
            <strong>{stats.defeats}</strong>
          </div>

          <div>
            <span>Win rate</span>
            <strong>{stats.winRate}%</strong>
          </div>

          <div>
            <span>Gold earned</span>
            <strong>{stats.goldEarned.toLocaleString()}</strong>
          </div>

          <div>
            <span>XP earned</span>
            <strong>{stats.xpEarned.toLocaleString()}</strong>
          </div>

          <div>
            <span>Damage dealt</span>
            <strong>{stats.damageDealt.toLocaleString()}</strong>
          </div>

          <div>
            <span>Damage taken</span>
            <strong>{stats.damageTaken.toLocaleString()}</strong>
          </div>

          <div>
            <span>Enemies defeated</span>
            <strong>{stats.enemiesDefeated}</strong>
          </div>

          <div>
            <span>Time adventuring</span>
            <strong>{stats.totalMinutes} min</strong>
          </div>
        </div>
      </section>

      <section aria-labelledby={`adventure-log-${character.id}`}>
        <h3 id={`adventure-log-${character.id}`}>Adventure history</h3>

        {sortedAdventures.length === 0 ? (
          <p className="character-history__empty">
            No deeds have been recorded for this adventurer yet.
          </p>
        ) : (
          <ol className="character-history__timeline">
            {sortedAdventures.map((adventure) => (
              <li
                key={adventure.id}
                className={`character-history__entry character-history__entry--${adventure.result}`}
              >
                <div>
                  <h4>{adventure.dungeonName}</h4>
                  <span>{adventure.result}</span>
                </div>

                <p>
                  {new Date(adventure.completedAt).toLocaleDateString("en-GB")}
                </p>

                <p>
                  {adventure.goldEarned} gold · {adventure.xpEarned} XP ·{" "}
                  {adventure.enemiesDefeated} enemies defeated
                </p>
              </li>
            ))}
          </ol>
        )}
      </section>
    </article>
  );
}

export default CharacterAdventureHistory;
