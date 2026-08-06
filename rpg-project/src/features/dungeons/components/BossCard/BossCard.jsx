function BossCard({ boss }) {
  return (
    <article className="boss-card">
      <p>Dungeon Boss</p>

      <h4>{boss.name}</h4>

      <p>HP: {boss.hp}</p>
      <p>Attack: {boss.attack}</p>

      {boss.defense !== undefined && <p>Defense: {boss.defense}</p>}
    </article>
  );
}

export default BossCard;
