import { get, ref, update } from "firebase/database";
import { database } from "../../../firebase/database.js";

export async function getEvents() {
  const eventsRef = ref(database, "events");
  const snapshot = await get(eventsRef);
  if (!snapshot.exists()) {
    return [];
  }
  return Object.values(snapshot.val());
}

export function getRandomEvent(events) {
  if (events.length === 0) {
    return null;
  }
  const randomIndex = Math.floor(Math.random() * events.length);
  return events[randomIndex];
}

export async function updateCharacterAfterEvent(firebaseKey, updatedStats) {
  const characterRef = ref(database, `characters/${firebaseKey}`);
  await update(characterRef, updatedStats);
}
