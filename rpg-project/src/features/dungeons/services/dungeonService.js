import { get, ref } from "firebase/database";
import { database } from "../../../firebase/database.js";

export async function getDungeons() {
  const dungeonsReference = ref(database, "dungeons");
  const snapshot = await get(dungeonsReference);

  if (!snapshot.exists()) {
    return [];
  }

  const dungeonsData = snapshot.val();

  return Object.entries(dungeonsData).map(([firebaseId, dungeon]) => ({
    firebaseId,
    ...dungeon,
  }));
}

export async function getDungeonById(dungeonId) {
  const dungeonReference = ref(database, `dungeons/${dungeonId}`);

  const snapshot = await get(dungeonReference);

  if (!snapshot.exists()) {
    return null;
  }

  return {
    firebaseId: dungeonId,
    ...snapshot.val(),
  };
}
export async function getEnemiesByDungeonId(dungeonId) {
  const enemiesReference = ref(database, "enemies");
  const snapshot = await get(enemiesReference);

  if (!snapshot.exists()) {
    return [];
  }

  const enemiesData = snapshot.val();

  const enemies = Object.entries(enemiesData).map(([firebaseId, enemy]) => ({
    firebaseId,
    ...enemy,
  }));

  return enemies.filter(
    (enemy) => String(enemy.dungeonId) === String(dungeonId),
  );
}
