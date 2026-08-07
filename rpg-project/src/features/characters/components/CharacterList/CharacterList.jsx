import CharacterCard from "../CharacterCard";

import "./CharacterList.css";

function CharacterList({ characters }) {
  if (characters.length === 0) {
    return (
      <div className="character-list-empty">
        <span aria-hidden="true">⚔</span>
        <h2>No adventurers found</h2>
        <p>Try another search or remove one of the active filters.</p>
      </div>
    );
  }

  return (
    <div className="character-list">
      {characters.map((character) => (
        <CharacterCard key={character.id} character={character} />
      ))}
    </div>
  );
}

export default CharacterList;
