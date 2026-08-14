const statKeys = ["hp", "mana", "attack", "defense"];

export function getEquipmentBonuses(equipment = {}, itemsById) {
  const bonuses = {
    hp: 0,
    mana: 0,
    attack: 0,
    defense: 0,
  };

  Object.values(equipment).forEach((itemId) => {
    if (!itemId) {
      return;
    }

    const item = itemsById.get(String(itemId));

    if (!item) {
      return;
    }

    bonuses.hp += Number(item.hpBonus ?? 0);
    bonuses.mana += Number(item.manaBonus ?? 0);
    bonuses.attack += Number(item.attack ?? 0);
    bonuses.defense += Number(item.defense ?? 0);
  });
}
