import "./CharacterEquipment.css";

const equipmentSlots = [
  { key: "weapon", label: "Weapon", icon: "⚔" },
  { key: "shield", label: "Shield", icon: "◈" },
  { key: "armor", label: "Armor", icon: "♜" },
  { key: "helmet", label: "Helmet", icon: "⌃" },
  { key: "accessory", label: "Accessory", icon: "◇" },
  { key: "boots", label: "Boots", icon: "⏚" },
];

function CharacterEquipment({ equipment = {}, onUnequip }) {
  return (
    <section className="character-panel character-equipment">
      <div className="character-panel__heading">
        <p>Loadout</p>
        <h2>Equipment</h2>
      </div>

      <div className="character-equipment__grid">
        {equipmentSlots.map((slot) => {
          const item = equipment[slot.key];

          return (
            <article
              className={`equipment-slot ${
                item ? "equipment-slot--filled" : ""
              }`}
              key={slot.key}
            >
              <span aria-hidden="true">{slot.icon}</span>

              <div>
                <p>{slot.label}</p>
                <strong>{item || "Empty slot"}</strong>

                {item && (
                  <button type="button" onClick={() => onUnequip(slot.key)}>
                    Unequip
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default CharacterEquipment;
