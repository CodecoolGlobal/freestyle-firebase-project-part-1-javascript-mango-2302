import { getCharacterImage } from "../../utils/characterImages";

import "./CharacterPortrait.css";

function CharacterPortrait({ character, size = "large" }) {
  const portrait = getCharacterImage(
    character.id,
    size === "card" ? "card" : "full",
  );

  return (
    <div className={`character-portrait character-portrait--${size}`}>
      <img
        src={portrait}
        alt={`${character.name} fantasy portrait`}
        loading="lazy"
      />

      <span className="character-portrait__class">{character.class}</span>
    </div>
  );
}

export default CharacterPortrait;
