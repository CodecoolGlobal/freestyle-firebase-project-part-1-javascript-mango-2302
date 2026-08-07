import DungeonCard from "../DungeonCard/DungeonCard.jsx";

function DungeonList({ dungeons }) {
  if (dungeons.length === 0) {
    return <p>No dungeons match the selected filter.</p>;
  }

  return (
    <div className="dungeon-list">
      {dungeons.map((dungeon) => (
        <DungeonCard key={dungeon.firebaseId} dungeon={dungeon} />
      ))}
    </div>
  );
}

export default DungeonList;
