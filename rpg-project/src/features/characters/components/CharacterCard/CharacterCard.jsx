import { Link } from "react-router-dom";

import CharacterPortrait from "../CharacterPortrait";
import { hasEquipment } from "../../utils/filterCharacters";
import getCharacterVitals from "../../utils/getCharacterVitals";

import "./CharacterCard.css";

function CharacterCard({ character }) {
  const { currentHp, currentMana, maxHp, maxMana, hpPercent, manaPercent } =
    getCharacterVitals(character);

  return (
    <article className="character-card">
      <CharacterPortrait character={character} size="card" />

      <div className="character-card__content">
        <div className="character-card__header">
          <div>
            <p className="character-card__eyebrow">Level {character.level}</p>

            <h2>{character.name}</h2>
          </div>

          <span
            className={`character-card__equipment ${
              hasEquipment(character) ? "is-equipped" : ""
            }`}
          >
            {hasEquipment(character) ? "Equipped" : "No equipment"}
          </span>
        </div>

        <div className="character-card__resources">
          <div
            className="character-card__resource"
            aria-label={`HP ${currentHp} out of ${maxHp}`}
          >
            <div><span>HP</span><strong>{currentHp} / {maxHp}</strong></div>
            <div className="character-card__bar">
              <span style={{ width: `${hpPercent}%` }} />
            </div>
          </div>
          <div
            className="character-card__resource"
            aria-label={`Mana ${currentMana} out of ${maxMana}`}
          >
            <div><span>Mana</span><strong>{currentMana} / {maxMana}</strong></div>
            <div className="character-card__bar character-card__bar--mana">
              <span style={{ width: `${manaPercent}%` }} />
            </div>
          </div>
        </div>

        <dl className="character-card__stats">
          <div>
            <dt>Attack</dt>
            <dd>{character.attack}</dd>
          </div>

          <div>
            <dt>Defense</dt>
            <dd>{character.defense}</dd>
          </div>

          <div>
            <dt>Gold</dt>
            <dd>{character.gold}</dd>
          </div>
        </dl>

        <Link
          className="character-card__link"
          to={`/characters/${character.id}`}
        >
          View character
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}

export default CharacterCard;
