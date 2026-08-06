function EnemyCard({ enemy }) {
  return (
    <article className="enemy-card">
      <h4>{enemy.name}</h4>

      <p>HP: {enemy.hp}</p>
      <p>Attack: {enemy.attack}</p>

      {enemy.defense !== undefined && <p>Defense: {enemy.defense}</p>}
    </article>
  );
}

export default EnemyCard;
