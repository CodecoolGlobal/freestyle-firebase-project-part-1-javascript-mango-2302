const backstories = {
  warrior: (name) =>
    `${name} survived the fall of a border kingdom and now carries a scarred blade into places from which few return.`,

  mage: (name) =>
    `${name} learned forbidden magic beneath a ruined observatory, where the stars whispered the names of sleeping horrors.`,

  rogue: (name) =>
    `${name} once served the thieves of the Black Lantern, but fled after stealing a secret worth more than any crown.`,

  ranger: (name) =>
    `${name} wandered the haunted forests for years, hunting the creatures that destroyed an ancient woodland home.`,

  archer: (name) =>
    `${name} never misses twice. Each arrow carries the memory of a village swallowed by the darkness.`,

  paladin: (name) =>
    `${name} swore an oath before a dying god and now seeks to restore a light that is slowly fading from the realm.`,

  priest: (name) =>
    `${name} hears the voices of the fallen and follows their warnings toward the kingdom's forgotten graves.`,

  cleric: (name) =>
    `${name} guards an ancient flame said to heal the innocent and burn those whose souls belong to the abyss.`,

  barbarian: (name) =>
    `${name} came from the frozen wastes, carrying the last war banner of a clan erased from history.`,
};

export function getCharacterBackstory(character = {}) {
  const name = character.name ?? "This adventurer";
  const characterClass = String(character.class ?? "")
    .trim()
    .toLowerCase();

  const createBackstory = backstories[characterClass];

  if (createBackstory) {
    return createBackstory(name);
  }

  return `${name} emerged from a forgotten corner of the realm, carrying secrets that even the oldest guild records cannot explain.`;
}
