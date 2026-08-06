function DungeonFilters({
  difficulties = [],
  selectedDifficulty,
  onDifficultyChange,
}) {
  function handleChange(event) {
    onDifficultyChange(event.target.value);
  }

  const difficultyOptions = ["All", ...difficulties];

  return (
    <div className="dungeon-filters">
      <label htmlFor="difficulty-filter">Filter by difficulty:</label>

      <select
        id="difficulty-filter"
        value={selectedDifficulty}
        onChange={handleChange}
      >
        {difficultyOptions.map((difficulty) => (
          <option key={difficulty} value={difficulty}>
            {difficulty}
          </option>
        ))}
      </select>
    </div>
  );
}

export default DungeonFilters;
