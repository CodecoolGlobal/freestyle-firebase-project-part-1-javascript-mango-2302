import getCharacterVitals from "../../utils/getCharacterVitals";

import "./CharacterStats.css";

function CharacterStats({ character }) {
  const { currentHp, currentMana, maxHp, maxMana, hpPercent, manaPercent } =
    getCharacterVitals(character);
  const xp = Number(character.xp ?? 0);
  const xpToNextLevel = Math.max(1, Number(character.xpToNextLevel ?? 100));
  const xpPercent = Math.min(100, Math.max(0, (xp / xpToNextLevel) * 100));

  return (
    <section className="character-panel character-stats">
      <div className="character-panel__heading">
        <p>Combat profile</p>
        <h2>Vitals and attributes</h2>
      </div>

      <div className="character-vitals">
        <div className="character-vital character-vital--health">
          <div><span>Health</span><strong>{currentHp} / {maxHp}</strong></div>
          <div className="character-vital__track"><span style={{ width: `${hpPercent}%` }} /></div>
        </div>
        <div className="character-vital character-vital--mana">
          <div><span>Mana</span><strong>{currentMana} / {maxMana}</strong></div>
          <div className="character-vital__track"><span style={{ width: `${manaPercent}%` }} /></div>
        </div>
      </div>

      <dl className="character-attributes">
        <div><dt>Attack</dt><dd>{Number(character.attack ?? 0)}</dd></div>
        <div><dt>Defense</dt><dd>{Number(character.defense ?? 0)}</dd></div>
        <div><dt>Gold</dt><dd>{Number(character.gold ?? 0).toLocaleString()}</dd></div>
        <div><dt>Level</dt><dd>{Number(character.level ?? 1)}</dd></div>
      </dl>

      <div className="character-experience">
        <div><span>Experience</span><strong>{xp} / {xpToNextLevel}</strong></div>
        <div className="character-experience__track"><span style={{ width: `${xpPercent}%` }} /></div>
      </div>
    </section>
  );
}

export default CharacterStats;
