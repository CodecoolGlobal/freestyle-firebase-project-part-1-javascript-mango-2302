import "./CharacterInventory.css";

const INVENTORY_CAPACITY = 12;

function CharacterInventory({
  inventory = [],
  onEquip,
  equippedItemIds = new Set(),
}) {
  const slots = Array.from(
    { length: INVENTORY_CAPACITY },
    (_, index) => inventory[index] ?? null,
  );

  return (
    <section className="character-panel character-inventory">
      <div className="character-panel__heading character-inventory__heading">
        <div>
          <p>Backpack</p>
          <h2>Inventory</h2>
        </div>
        <span>
          {inventory.length} / {INVENTORY_CAPACITY} slots
        </span>
      </div>

      <div className="character-inventory__grid">
        {slots.map((entry, index) => {
          const isEquipped = equippedItemIds.has(String(entry?.item?.id));
          return (
            <article
              className={`inventory-slot ${entry ? "inventory-slot--filled" : ""}`}
              key={entry?.id ?? index}
              title={entry?.item?.name ?? "Empty inventory slot"}
            >
              <span className="inventory-slot__number">{index + 1}</span>
              {entry ? (
                <>
                  <strong>{entry.item?.name ?? "Unknown item"}</strong>
                  <small>{entry.item?.type ?? "Item"}</small>
                  <span className="inventory-slot__quantity">
                    ×{entry.quantity ?? 1}
                  </span>
                  {entry.item?.slot && (
                    <button
                      type="button"
                      onClick={() => onEquip(entry.item.id)}
                      disabled={isEquipped}
                    >
                      {isEquipped ? "Equipped" : "Equip"}
                    </button>
                  )}
                </>
              ) : (
                <span className="inventory-slot__empty">Empty</span>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default CharacterInventory;
