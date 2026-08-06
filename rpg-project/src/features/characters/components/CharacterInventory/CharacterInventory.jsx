function CharacterInventory({ inventory }) {
  return (
    <section>
      <h2>Inventory</h2>

      {inventory.length === 0 ? (
        <p>Inventory is empty.</p>
      ) : (
        <ul>
          {inventory.map(({ id, item, quantity }) => (
            <li key={id}>
              {item?.name ?? "Unknown item"} ({item?.type}) x {quantity}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default CharacterInventory;
