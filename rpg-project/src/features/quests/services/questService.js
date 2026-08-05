import { get, ref } from "firebase/database";
import { database } from "../../../firebase/database.js";

export async function getQuests() {
    const questsReference = ref(database,"quests");
    const snapshot = await get(questsReference);
    if (!snapshot.exists()){
      return [];
    }
    return snapshot.val();
  }


export async function completeQuest() {
  return null;
}
