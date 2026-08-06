import CharacterCard from "../CharacterCard/CharacterCard";

import "./CharacterList.css";

function CharacterList({ characters }) {
  if (characters.length === 0) {
    return <p>No characters found.</p>;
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
