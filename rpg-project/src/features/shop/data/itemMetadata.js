const descriptions = {
  1: "A dependable iron blade forged for adventurers taking their first steps beyond the city walls.",
  2: "A sturdy steel shield that has turned aside countless claws, arrows, and poorly aimed axes.",
  3: "A balanced hunting bow crafted from seasoned yew for quick and accurate shots.",
  4: "A novice mage's staff whose crystal gently amplifies the flow of arcane energy.",
  5: "Flexible leather protection reinforced at the shoulders without sacrificing freedom of movement.",
  6: "A practical iron helmet offering reliable protection against glancing blows.",
  7: "A crimson restorative draught that closes minor wounds and steadies exhausted adventurers.",
  8: "A bright-blue tonic that replenishes the magical reserves of spellcasters.",
  9: "A finely engraved golden ring said to bring its wearer a small measure of good fortune.",
  10: "A crystal-tipped wand that focuses spells into precise bursts of magical power.",
  11: "A blackened dagger that drinks in surrounding light and strikes with unsettling silence.",
  12: "Ancient runes flare along this greatsword whenever it is raised against a worthy foe.",
  13: "A fearsome bow carved from dragonbone, capable of launching arrows with devastating force.",
  14: "A radiant staff attuned to celestial energy and the distant rhythm of the stars.",
  15: "Exceptionally light mithril armor that provides remarkable protection without burdening its wearer.",
  16: "Massive plate armor built for stalwart defenders who refuse to yield a single step.",
  17: "A living mantle of darkness that blurs its wearer at the edge of every shadow.",
  18: "A blazing phoenix pendant whose warmth inspires courage and promises renewal.",
  19: "A sapphire ring that sharpens perception and reveals details others overlook.",
  20: "An enormous rune-bound belt that grants its bearer the endurance of a mountain giant.",
  21: "A concentrated healing elixir capable of mending grievous wounds in moments.",
  22: "A potent arcane infusion that restores even deeply depleted magical reserves.",
  23: "A fiery alchemical mixture that temporarily floods the body with extraordinary strength.",
  24: "A fortified emerald elixir that hardens resolve and helps the body endure punishment.",
  25: "A thunderous war hammer charged with the fury of a raging storm.",
  26: "A forbidden blade shaped in the abyss, eager to tear through armor and enchantment alike.",
  27: "A priceless crown worn by forgotten monarchs, still humming with sovereign power.",
  28: "A legendary shield whose crystal heart bends hostile magic into harmless colored light.",
  29: "Enchanted boots that make every stride lighter and every escape impossibly swift.",
  30: "An ancient grimoire containing spells erased from history and warnings best left unread.",
};

export function getItemRarity(value) {
  const price = Number(value ?? 0);
  if (price >= 1200) return "Legendary";
  if (price >= 700) return "Epic";
  if (price >= 300) return "Rare";
  if (price >= 120) return "Uncommon";
  return "Common";
}

export function getItemDescription(item) {
  return descriptions[Number(item.id)] ??
    `A ${String(item.type ?? "mysterious item").toLowerCase()} offered by the Gilded Griffin merchant.`;
}
