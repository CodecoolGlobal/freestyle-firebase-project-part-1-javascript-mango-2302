import { get, ref, update } from "firebase/database";
import { database } from "./src/firebase/database.js";
import { data } from "react-router-dom";

const emptyEquipment = {
  accessory: "",
  armor: "",
  helmet: "",
  shield: "",
  weapon: "",
  boots: "",
};

async function addEquipmentToCharacters() {
  try {
    const charactersReference = ref(database, "characters");
    const snapshot = await get(charactersReference);

    if (!snapshot.exists()) {
      console.log("No characters found");
      return;
    }

    const characters = snapshot.val();
    const updates = {};

    Object.entries(characters).forEach(([characterKey, character]) => {
      if (!character.equipment) {
        updates[`characters/${characterKey}/equipment`] = emptyEquipment;
      }
    });

    if (Object.keys(updates).length === 0) {
      console.log("Every character has an equipment");
      return;
    }

    await update(ref(database), updates);
    console.log("Equipment added to characters");
  } catch (error) {
    console.error(error || "Failed to update characters");
  }
}

addEquipmentToCharacters();
