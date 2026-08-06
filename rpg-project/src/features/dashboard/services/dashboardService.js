import { get, ref } from "firebase/database";

import { database } from "../../../firebase/database.js";

async function getCollection(collectionName) {
  const collectionReference = ref(database, collectionName);
  const snapshot = await get(collectionReference);

  if (!snapshot.exists()) {
    return [];
  }

  const collectionData = snapshot.val();

  return Array.isArray(collectionData)
    ? collectionData.filter(Boolean)
    : Object.values(collectionData);
}

export async function getDashboardData() {
  const [characters, dungeons, quests, enemies, bosses, items] =
    await Promise.all([
      getCollection("characters"),
      getCollection("dungeons"),
      getCollection("quests"),
      getCollection("enemies"),
      getCollection("bosses"),
      getCollection("items"),
    ]);

  return {
    characters,
    dungeons,
    quests,
    enemies,
    bosses,
    items,
  };
}
