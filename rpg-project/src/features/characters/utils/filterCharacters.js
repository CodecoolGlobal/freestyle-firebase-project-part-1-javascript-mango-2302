export function filterCharacters(characters, filters) {
  const normalizedSearch = filters.search.trim().toLowerCase();

  return characters.filter((character) => {
    const matchesSearch =
      normalizedSearch.length === 0 ||
      character.name?.toLowerCase().includes(normalizedSearch) ||
      character.class?.toLowerCase().includes(normalizedSearch);

    const matchesClass =
      filters.characterClass === "all" ||
      character.class === filters.characterClass;

    const matchesEquipment =
      filters.equipment === "all" ||
      (filters.equipment === "equipped" && hasEquipment(character)) ||
      (filters.equipment === "empty" && !hasEquipment(character));

    return matchesSearch && matchesClass && matchesEquipment;
  });
}

export function hasEquipment(character) {
  if (!character?.equipment) {
    return false;
  }

  return Object.values(character.equipment).some(Boolean);
}
