const sortFunctions = {
  name: (first, second) => first.name.localeCompare(second.name),
  level: (first, second) => second.level - first.level,
  hp: (first, second) => second.hp - first.hp,
  attack: (first, second) => second.attack - first.attack,
  defense: (first, second) => second.defense - first.defense,
  gold: (first, second) => second.gold - first.gold,
};

export function sortCharacters(characters, sortBy) {
  const sortFunction = sortFunctions[sortBy] ?? sortFunctions.name;

  return [...characters].sort(sortFunction);
}
