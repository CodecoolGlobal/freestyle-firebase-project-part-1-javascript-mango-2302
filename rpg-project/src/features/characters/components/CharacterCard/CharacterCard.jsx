import { Link } from "react-router-dom";

import "./CharacterCard.css";

function CharacterCard({ character }) {
  return (
    <article className="character-card">
      <h2>{character.name}</h2>

      <p>{character.class}</p>
      <p>Level {character.level}</p>
      <p>HP: {character?.hp ?? 0}</p>

      <Link to={`/characters/${character.id}`}>View details</Link>
    </article>
  );
}

export default CharacterCard;
