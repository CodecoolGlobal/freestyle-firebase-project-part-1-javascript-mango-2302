import { get, ref, runTransaction } from "firebase/database";

import { database } from "../../../firebase/database.js";
import getFirebaseArray from "../../../utils/getFirebaseArray.js";

async function getCollection(collectionName) {
  const collectionReference = ref(database, collectionName);
  const snapshot = await get(collectionReference);

  return getFirebaseArray(snapshot.val());
}

export async function getShopData() {
  const [items, characters, inventory] = await Promise.all([
    getCollection("items"),
    getCollection("characters"),
    getCollection("inventory"),
  ]);

  return {
    items,
    characters,
    inventory,
  };
}

export async function getShopItems() {
  return getCollection("items");
}

function getCollectionEntries(collection) {
  if (!collection) {
    return [];
  }

  return Object.entries(collection).filter(([, entry]) => entry);
}

function createPurchaseError(code, message) {
  const error = new Error(message);
  error.code = code;
  return error;
}

export async function buyShopItem({ characterId, itemId }) {
  const normalizedCharacterId = String(characterId);
  const normalizedItemId = String(itemId);
  const databaseReference = ref(database);
  let failure = null;
  let purchasedItem = null;

  const databaseSnapshot = await get(databaseReference);

  if (!databaseSnapshot.exists()) {
    throw createPurchaseError(
      "shop/unavailable",
      "The shop database is unavailable.",
    );
  }

  const transactionResult = await runTransaction(
    databaseReference,
    (currentData) => {
      failure = null;
      purchasedItem = null;

      if (!currentData) {
        return currentData;
      }

      const characterEntry = getCollectionEntries(currentData.characters).find(
        ([, character]) => String(character.id) === normalizedCharacterId,
      );
      const itemEntry = getCollectionEntries(currentData.items).find(
        ([, item]) => String(item.id) === normalizedItemId,
      );

      if (!characterEntry) {
        failure = createPurchaseError(
          "shop/character-not-found",
          "The selected character no longer exists.",
        );
        return;
      }

      if (!itemEntry) {
        failure = createPurchaseError(
          "shop/item-not-found",
          "This item is no longer available.",
        );
        return;
      }

      const [characterKey, character] = characterEntry;
      const [, item] = itemEntry;
      const price = Number(item.value ?? 0);
      const currentGold = Number(character.gold ?? 0);
      const inventoryEntries = getCollectionEntries(currentData.inventory);
      const characterInventory = inventoryEntries.filter(
        ([, entry]) => String(entry.characterId) === normalizedCharacterId,
      );
      const existingInventoryEntry = characterInventory.find(
        ([, entry]) => String(entry.itemId) === normalizedItemId,
      );

      if (!Number.isFinite(price) || price < 0) {
        failure = createPurchaseError(
          "shop/invalid-price",
          "This item has an invalid price.",
        );
        return;
      }

      if (currentGold < price) {
        failure = createPurchaseError(
          "shop/insufficient-gold",
          "The selected character does not have enough gold.",
        );
        return;
      }

      if (!existingInventoryEntry && characterInventory.length >= 12) {
        failure = createPurchaseError(
          "shop/inventory-full",
          "The selected character's backpack is full.",
        );
        return;
      }

      currentData.characters[characterKey] = {
        ...character,
        gold: currentGold - price,
      };

      if (existingInventoryEntry) {
        const [inventoryKey, inventoryEntry] = existingInventoryEntry;
        currentData.inventory[inventoryKey] = {
          ...inventoryEntry,
          quantity: Number(inventoryEntry.quantity ?? 1) + 1,
        };
      } else {
        const nextInventoryId =
          inventoryEntries.reduce(
            (highestId, [, entry]) =>
              Math.max(highestId, Number(entry.id) || 0),
            0,
          ) + 1;

        if (Array.isArray(currentData.inventory)) {
          currentData.inventory.push({
            id: nextInventoryId,
            characterId: character.id,
            itemId: item.id,
            quantity: 1,
          });
        } else {
          currentData.inventory ??= {};
          currentData.inventory[nextInventoryId] = {
            id: nextInventoryId,
            characterId: character.id,
            itemId: item.id,
            quantity: 1,
          };
        }
      }

      purchasedItem = item;
      return currentData;
    },
    { applyLocally: false },
  );

  if (!transactionResult.committed || !purchasedItem) {
    throw (
      failure ??
      createPurchaseError(
        "shop/purchase-cancelled",
        "The purchase could not be completed.",
      )
    );
  }

  return purchasedItem;
}
