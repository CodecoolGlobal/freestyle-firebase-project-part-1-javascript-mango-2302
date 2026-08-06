import "./CharacterSkills.css";

function CharacterSkills({ skills = [] }) {
  return (
    <section>
      <h2>Skills</h2>

      {skills.length === 0 ? (
        <p>No skills learned yet.</p>
      ) : (
        <ul>
          {skills.map((skill) => (
            <li key={skill.id}>
              <strong>{skill.name}</strong> — {skill.type}, power: {skill.power}
              , mana cost: {skill.manaCost}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default CharacterSkills;
