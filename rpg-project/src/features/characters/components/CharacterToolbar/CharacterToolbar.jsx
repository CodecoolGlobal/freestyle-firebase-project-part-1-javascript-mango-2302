import "./CharacterToolbar.css";

function CharacterToolbar({ filters, classes, resultCount, onChange, onReset }) {
  function handleChange(event) {
    onChange(event.target.name, event.target.value);
  }

  return (
    <section className="character-toolbar" aria-label="Character filters">
      <div className="character-toolbar__top">
        <div>
          <p>Guild roster</p>
          <h2>{resultCount} adventurers</h2>
        </div>

        <button type="button" onClick={onReset}>
          Reset filters
        </button>
      </div>

      <div className="character-toolbar__controls">
        <label className="character-toolbar__search">
          <span>Search</span>
          <input
            type="search"
            name="search"
            value={filters.search}
            onChange={handleChange}
            placeholder="Name or class..."
          />
        </label>

        <label>
          <span>Class</span>
          <select
            name="characterClass"
            value={filters.characterClass}
            onChange={handleChange}
          >
            <option value="all">All classes</option>
            {classes.map((characterClass) => (
              <option key={characterClass} value={characterClass}>
                {characterClass}
              </option>
            ))}
          </select>
        </label>

        <label>
          <span>Equipment</span>
          <select name="equipment" value={filters.equipment} onChange={handleChange}>
            <option value="all">All characters</option>
            <option value="equipped">Has equipment</option>
            <option value="empty">Empty equipment</option>
          </select>
        </label>

        <label>
          <span>Sort by</span>
          <select name="sortBy" value={filters.sortBy} onChange={handleChange}>
            <option value="name">Name</option>
            <option value="level">Level</option>
            <option value="hp">Health</option>
            <option value="attack">Attack</option>
            <option value="defense">Defense</option>
            <option value="gold">Gold</option>
          </select>
        </label>
      </div>
    </section>
  );
}

export default CharacterToolbar;
