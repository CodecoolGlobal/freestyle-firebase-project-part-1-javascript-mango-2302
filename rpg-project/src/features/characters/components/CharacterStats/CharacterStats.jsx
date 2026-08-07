import "./CharacterStats.css";

const statDefinitions = [
  { key: "hp", label: "Health", tone: "health" },
  { key: "mana", label: "Mana", tone: "mana" },
  { key: "attack", label: "Attack", tone: "attack" },
  { key: "defense", label: "Defense", tone: "defense" },
];

function CharacterStats({ character }) {
  const maximum = Math.max(
    1,
    ...statDefinitions.map((stat) => Number(character[stat.key]) || 0),
  );

  return (
    <section className="character-panel character-stats">
      <div className="character-panel__heading">
        <p>Combat profile</p>
        <h2>Core stats</h2>
      </div>

      <div className="character-stats__list">
        {statDefinitions.map((stat) => {
          const value = Number(character[stat.key]) || 0;
          const width = Math.max(3, (value / maximum) * 100);

          return (
            <div className="character-stat" key={stat.key}>
              <div>
                <span>{stat.label}</span>
                <strong>{value}</strong>
              </div>
              <div className="character-stat__track">
                <span
                  className={`character-stat__fill character-stat__fill--${stat.tone}`}
                  style={{ width: `${width}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <dl className="character-stats__meta">
        <div>
          <dt>Experience</dt>
          <dd>
            {character.xp ?? 0} / {character.xpToNextLevel ?? 100}
          </dd>
        </div>
        <div>
          <dt>Gold</dt>
          <dd>{Number(character.gold ?? 0).toLocaleString()}</dd>
        </div>
      </dl>
    </section>
  );
}

export default CharacterStats;
