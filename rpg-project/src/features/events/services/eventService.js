import { get, ref } from "firebase/database";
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
