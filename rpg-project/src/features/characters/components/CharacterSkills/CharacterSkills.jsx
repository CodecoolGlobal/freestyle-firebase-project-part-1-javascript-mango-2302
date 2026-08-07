import "./CharacterSkills.css";

function CharacterSkills({ skills = [] }) {
  return (
    <section className="character-panel character-skills">
      <div className="character-panel__heading">
        <p>Abilities</p>
        <h2>Skills</h2>
      </div>

      {skills.length === 0 ? (
        <div className="character-skills__empty">
          <span aria-hidden="true">✦</span>
          <p>No skills learned yet.</p>
        </div>
      ) : (
        <div className="character-skills__grid">
          {skills.map((skill) => (
            <article key={skill.id}>
              <div>
                <span>{skill.type ?? "Skill"}</span>
                <strong>{skill.name}</strong>
              </div>
              <dl>
                <div>
                  <dt>Power</dt>
                  <dd>{skill.power ?? 0}</dd>
                </div>
                <div>
                  <dt>Mana</dt>
                  <dd>{skill.manaCost ?? 0}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default CharacterSkills;
