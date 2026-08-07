import { Link } from "react-router-dom";

import CharacterPortrait from "../CharacterPortrait";
import { hasEquipment } from "../../utils/filterCharacters";

import "./CharacterCard.css";

function CharacterCard({ character }) {
  const hpPercent = Math.min(100, Math.max(0, Number(character.hp) || 0));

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

        <div
          className="character-card__health"
          aria-label={`HP ${character.hp}`}
        >
          <div>
            <span>Health</span>
            <strong>{character.hp}</strong>
          </div>

          <div className="character-card__bar">
            <span
              style={{
                width: `${hpPercent}%`,
              }}
            />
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
