import { get, ref } from "firebase/database";

import { database } from "../../../firebase/database";
import getFirebaseArray from "../../../utils/getFirebaseArray";

async function getCollection(collectionName) {
  const collectionReference = ref(database, collectionName);
  const snapshot = await get(collectionReference);

  return getFirebaseArray(snapshot.val());
}

export async function getCharacters() {
  return getCollection("characters");
}

export async function getCharacterDetails(characterId) {
  const normalizedId = String(characterId);

  const [characters, items, inventoryEntries, skills] = await Promise.all([
    getCollection("characters"),
    getCollection("items"),
    getCollection("inventory"),
    getCollection("skills"),
  ]);

  const character = characters.find(
    (currentCharacter) => String(currentCharacter.id) === normalizedId,
  );

  if (!character) {
    return null;
  }

  const itemsById = new Map(items.map((item) => [String(item.id), item]));

  const characterInventory = inventoryEntries
    .filter((entry) => String(entry.characterId) === normalizedId)
    .map((entry) => ({
      ...entry,
      item: itemsById.get(String(entry.itemId)),
    }));

  const characterSkills = skills.filter(
    (skill) => String(skill.characterId) === normalizedId,
  );

  return {
    character,
    inventory: characterInventory,
    skills: characterSkills,
  };
}
