import { get, ref, update } from "firebase/database";
import { database } from "../../../firebase/database.js";

export async function getQuests() {
  const questsReference = ref(database, "quests");
  const snapshot = await get(questsReference);
  if (!snapshot.exists()) {
    return [];
  }
  const questData = snapshot.val();
  return Object.entries(questData).map(([firebaseKey, quest]) => ({
    firebaseKey,
    ...quest,
  }));
}

export async function completeQuest(firebaseKey) {
  const questReference = ref(database, `quests/${firebaseKey}`);
  await update(questReference, {
    completed: true,
  });
}
