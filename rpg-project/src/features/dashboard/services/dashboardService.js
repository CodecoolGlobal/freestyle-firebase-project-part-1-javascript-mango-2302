import { get, ref } from "firebase/database";

import { database } from "../../../firebase/database";

export async function getCharacters() {
  const charactersReference = ref(database, "characters");

  const snapshot = await get(charactersReference);

  if (!snapshot.exists()) {
    return [];
  }

  return snapshot.val();
}
