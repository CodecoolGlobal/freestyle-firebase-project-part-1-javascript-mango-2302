function CharacterStats({ character }) {
  return (
    <section>
      <h2>Stats</h2>
      <p>HP: {character.hp}</p>
      <p>Mana: {character.mana}</p>
      <p>Attack: {character.attack}</p>
      <p>Defense: {character.defense}</p>
      <p>
        XP: {character.xp} / {character.xpToNextLevel}
      </p>
      <p>Gold: {character.gold}</p>
    </section>
  );
}

export default CharacterStats;
