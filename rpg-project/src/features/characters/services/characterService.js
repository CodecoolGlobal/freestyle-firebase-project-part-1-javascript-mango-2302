import { get, ref, update } from "firebase/database";

import { database } from "../../../firebase/database";
import getFirebaseArray from "../../../utils/getFirebaseArray";

async function getCollection(collectionName) {
  const collectionReference = ref(database, collectionName);
  const snapshot = await get(collectionReference);

  return getFirebaseArray(snapshot.val());
}

export async function getCharacters() {
  const [characters, items] = await Promise.all([
    getCollection("characters"),
    getCollection("items"),
  ]);

  const itemsById = new Map(items.map((item) => [String(item.id), item]));

  return characters.map((character) => addEquipmentStats(character, itemsById));
}

const equipmentSlots = [
  "accessory",
  "armor",
  "boots",
  "helmet",
  "shield",
  "weapon",
];

function clamp(value, minimum, maximum) {
  return Math.min(maximum, Math.max(minimum, value));
}

function getEntries(collection) {
  return Object.entries(collection ?? {}).filter(([, value]) => value);
}

function getEquipmentBonuses(equipment = {}, itemsById) {
  return Object.values(equipment).reduce(
    (bonuses, itemId) => {
      const item = itemsById.get(String(itemId));

      if (!item) {
        return bonuses;
      }

      return {
        hp: bonuses.hp + Number(item.hpBonus ?? 0),
        mana: bonuses.mana + Number(item.manaBonus ?? 0),
        attack: bonuses.attack + Number(item.attack ?? 0),
        defense: bonuses.defense + Number(item.defense ?? 0),
      };
    },
    { hp: 0, mana: 0, attack: 0, defense: 0 },
  );
}

function addEquipmentStats(character, itemsById) {
  const bonuses = getEquipmentBonuses(character.equipment, itemsById);

  return {
    ...character,
    hp: Number(character.hp ?? 0) + bonuses.hp,
    mana: Number(character.mana ?? 0) + bonuses.mana,
    attack: Number(character.attack ?? 0) + bonuses.attack,
    defense: Number(character.defense ?? 0) + bonuses.defense,
  };
}

export async function equipItem({ characterId, itemId }) {
  const normalizedCharacterId = String(characterId);
  const normalizedItemId = String(itemId);

  const databaseSnapshot = await get(ref(database));

  if (!databaseSnapshot.exists()) {
    throw new Error("The database is unavailable.");
  }

  const databaseData = databaseSnapshot.val();

  const characterEntry = getEntries(databaseData.characters).find(
    ([, character]) => String(character.id) === normalizedCharacterId,
  );

  const itemEntry = getEntries(databaseData.items).find(
    ([, item]) => String(item.id) === normalizedItemId,
  );

  if (!characterEntry) {
    throw new Error("Character not found.");
  }

  if (!itemEntry) {
    throw new Error("Item not found.");
  }

  const [characterKey] = characterEntry;
  console.log("Equip lookup:", {
    characterId,
    characterKey,
    path: `characters/${characterKey}`,
    itemId,
  });
  const [, item] = itemEntry;

  if (!equipmentSlots.includes(item.slot)) {
    throw new Error("This item cannot be equipped.");
  }

  const characterOwnsItem = getEntries(databaseData.inventory).some(
    ([, entry]) =>
      String(entry.characterId) === normalizedCharacterId &&
      String(entry.itemId) === normalizedItemId &&
      Number(entry.quantity ?? 0) > 0,
  );

  if (!characterOwnsItem) {
    throw new Error("This character does not own this item.");
  }

  const itemsById = new Map(
    getEntries(databaseData.items).map(([, databaseItem]) => [
      String(databaseItem.id),
      databaseItem,
    ]),
  );
  const [, character] = characterEntry;

  const currentEquipment = {
    accessory: "",
    armor: "",
    boots: "",
    helmet: "",
    shield: "",
    weapon: "",
    ...character.equipment,
  };

  if (
    Object.values(currentEquipment).some(
      (equippedItemId) => String(equippedItemId) === normalizedItemId,
    )
  ) {
    throw new Error("This item is already equipped.");
  }

  const oldBonuses = getEquipmentBonuses(currentEquipment, itemsById);

  const nextEquipment = {
    ...currentEquipment,
    [item.slot]: item.id,
  };

  const newBonuses = getEquipmentBonuses(nextEquipment, itemsById);

  const oldMaxHp = Number(character.hp ?? 0) + oldBonuses.hp;
  const newMaxHp = Number(character.hp ?? 0) + newBonuses.hp;

  const oldMaxMana = Number(character.mana ?? 0) + oldBonuses.mana;
  const newMaxMana = Number(character.mana ?? 0) + newBonuses.mana;

  await update(ref(database, `characters/${characterKey}`), {
    equipment: nextEquipment,
    currentHp: clamp(
      Number(character.currentHp ?? oldMaxHp) + (newMaxHp - oldMaxHp),
      0,
      newMaxHp,
    ),
    currentMana: clamp(
      Number(character.currentMana ?? oldMaxMana) + (newMaxMana - oldMaxMana),
      0,
      newMaxMana,
    ),
  });
}

export async function unequipItem({ characterId, slot }) {
  const normalizedCharacterId = String(characterId);

  if (!equipmentSlots.includes(slot)) {
    throw new Error("Invalid equipment slot.");
  }

  const databaseSnapshot = await get(ref(database));

  if (!databaseSnapshot.exists()) {
    throw new Error("The database is unavailable.");
  }

  const databaseData = databaseSnapshot.val();

  const characterEntry = getEntries(databaseData.characters).find(
    ([, character]) => String(character.id) === normalizedCharacterId,
  );

  if (!characterEntry) {
    throw new Error("Character not found.");
  }

  const [characterKey, character] = characterEntry;

  const itemsById = new Map(
    getEntries(databaseData.items).map(([, item]) => [String(item.id), item]),
  );

  const currentEquipment = {
    accessory: "",
    armor: "",
    boots: "",
    helmet: "",
    shield: "",
    weapon: "",
    ...character.equipment,
  };

  if (!currentEquipment[slot]) {
    throw new Error("This slot is already empty.");
  }

  const oldBonuses = getEquipmentBonuses(currentEquipment, itemsById);

  const nextEquipment = {
    ...currentEquipment,
    [slot]: null,
  };

  const newBonuses = getEquipmentBonuses(nextEquipment, itemsById);

  const oldMaxHp = Number(character.hp ?? 0) + oldBonuses.hp;
  const newMaxHp = Number(character.hp ?? 0) + newBonuses.hp;

  const oldMaxMana = Number(character.mana ?? 0) + oldBonuses.mana;
  const newMaxMana = Number(character.mana ?? 0) + newBonuses.mana;

  await update(ref(database, `characters/${characterKey}`), {
    equipment: nextEquipment,
    currentHp: clamp(
      Number(character.currentHp ?? oldMaxHp) + (newMaxHp - oldMaxHp),
      0,
      newMaxHp,
    ),
    currentMana: clamp(
      Number(character.currentMana ?? oldMaxMana) + (newMaxMana - oldMaxMana),
      0,
      newMaxMana,
    ),
  });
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

  const characterWithEquipmentStats = addEquipmentStats(character, itemsById);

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
    character: characterWithEquipmentStats,
    inventory: characterInventory,
    skills: characterSkills,
  };
}
