import portrait1 from "../../../assets/characters/portrait-1.jpg";
import portrait2 from "../../../assets/characters/portrait-2.jpg";
import portrait3 from "../../../assets/characters/portrait-3.jpg";
import portrait4 from "../../../assets/characters/portrait-4.jpg";
import portrait5 from "../../../assets/characters/portrait-5.jpg";
import portrait6 from "../../../assets/characters/portrait-6.jpg";

const portraits = [portrait1, portrait2, portrait3, portrait4, portrait5, portrait6];

const classPortraitIndexes = {
  Paladin: 6,
  Warrior: 6,
  Mage: 1,
  Sorcerer: 1,
  Priest: 1,
  Rogue: 5,
  Hunter: 2,
  Ranger: 2,
  Druid: 3,
  Necromancer: 5,
  Berserker: 4,
  Monk: 4,
};

export function getCharacterPortrait(character) {
  if (!character) {
    return portraits[0];
  }

  const classIndex = classPortraitIndexes[character.class];

  if (classIndex) {
    return portraits[classIndex - 1];
  }

  const numericId = Number(character.id);
  const fallbackIndex = Number.isNaN(numericId)
    ? character.name?.length ?? 0
    : numericId;

  return portraits[Math.abs(fallbackIndex) % portraits.length];
}
