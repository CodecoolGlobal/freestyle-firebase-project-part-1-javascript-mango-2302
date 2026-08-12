const cardImages = import.meta.glob("../../../assets/characters/card/*.webp", {
  eager: true,
  import: "default",
});

const fullImages = import.meta.glob("../../../assets/characters/full/*.webp", {
  eager: true,
  import: "default",
});

const characterAssetNames = {
  1: "arthas", 2: "jaina", 3: "kael", 4: "borin", 5: "elyndra",
  6: "fenris", 7: "morgath", 8: "tharok", 9: "ashara", 10: "zorin",
  11: "velmora", 12: "draven", 13: "lyrien", 14: "grimnar",
  15: "bardric", 16: "vaelen", 17: "malakar", 18: "seraphina",
  19: "oriana", 20: "rylen",
};

export function getCharacterImage(characterId, variant = "card") {
  const name = characterAssetNames[Number(characterId)];
  const images = variant === "full" ? fullImages : cardImages;
  return images[`../../../assets/characters/${variant}/${name}.webp`];
}
