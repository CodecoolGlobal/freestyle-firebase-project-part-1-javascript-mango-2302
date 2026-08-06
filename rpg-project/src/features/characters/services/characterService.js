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
  const id = Number(characterId);

  const [characters, items, inventoryEntries, skills] = await Promise.all([
    getCollection("characters"),
    getCollection("items"),
    getCollection("inventory"),
    getCollection("skills"),
  ]);

  const character = characters.find((character) => character.id === id);

  if (!character) {
    return null;
  }

  const itemsById = new Map(items.map((item) => [item.id, item]));

  const characterInventory = inventoryEntries
    .filter((entry) => entry.characterId === id)
    .map((entry) => ({
      ...entry,
      item: itemsById.get(entry.itemId),
    }));

  const characterSkills = skills.filter((skill) => skill.characterId === id);

  return {
    character,
    inventory: characterInventory,
    skills: characterSkills,
  };
}
