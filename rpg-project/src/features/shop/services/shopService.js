import { get, ref, runTransaction } from "firebase/database";

import { database } from "../../../firebase/database.js";
import getFirebaseArray from "../../../utils/getFirebaseArray.js";
import {
  getItemDescription,
  getItemRarity,
} from "../data/itemMetadata.js";

async function getCollection(collectionName) {
  const collectionReference = ref(database, collectionName);
  const snapshot = await get(collectionReference);

  return getFirebaseArray(snapshot.val());
}

export async function getShopData() {
  const [characters, inventory] = await Promise.all([
    getCollection("characters"),
    getCollection("inventory"),
  ]);
  const enrichedItems = await ensureItemMetadata();
  const currentStock = await ensureShopStock(enrichedItems);
  const shopStock = await restockShopIfDue(enrichedItems, currentStock);

  return {
    items: enrichedItems.map((item) => ({
      ...item,
      stock: Number(shopStock[String(item.id)] ?? 0),
    })),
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
      const currentStock = Number(
        currentData.shopStock?.[normalizedItemId] ?? 0,
      );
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

      if (!Number.isFinite(currentStock) || currentStock < 1) {
        failure = createPurchaseError(
          "shop/out-of-stock",
          "This item is currently out of stock.",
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

      currentData.shopStock[normalizedItemId] = currentStock - 1;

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

async function ensureItemMetadata() {
  const itemsReference = ref(database, "items");
  const transactionResult = await runTransaction(
    itemsReference,
    (currentItems) => {
      if (!currentItems) return currentItems;

      const nextItems = Array.isArray(currentItems)
        ? [...currentItems]
        : { ...currentItems };

      Object.entries(nextItems).forEach(([key, item]) => {
        if (!item) return;
        nextItems[key] = {
          ...item,
          description: item.description || getItemDescription(item),
          rarity: item.rarity || getItemRarity(item.value),
        };
      });

      return nextItems;
    },
    { applyLocally: false },
  );

  return getFirebaseArray(transactionResult.snapshot.val());
}

function getInitialStock(itemValue) {
  const value = Number(itemValue ?? 0);

  if (value <= 100) return 8;
  if (value <= 250) return 6;
  if (value <= 500) return 4;
  if (value <= 1000) return 3;
  return 2;
}

async function ensureShopStock(items) {
  const stockReference = ref(database, "shopStock");
  const transactionResult = await runTransaction(
    stockReference,
    (currentStock) => {
      const nextStock =
        currentStock && typeof currentStock === "object"
          ? { ...currentStock }
          : {};

      items.forEach((item) => {
        const itemId = String(item.id);
        if (nextStock[itemId] === undefined || nextStock[itemId] === null) {
          nextStock[itemId] = getInitialStock(item.value);
        }
      });

      return nextStock;
    },
    { applyLocally: false },
  );

  return transactionResult.snapshot.val() ?? {};
}

function getBudapestTime(timestamp) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Budapest",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date(timestamp));
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));

  return {
    day: `${values.year}-${values.month}-${values.day}`,
    hour: Number(values.hour),
  };
}

async function restockShopIfDue(items, currentStock) {
  const lastRestockSnapshot = await get(
    ref(database, "shopRestock/lastRestockDay"),
  );
  const currentTimestamp = Date.now();
  const budapestTime = getBudapestTime(currentTimestamp);
  if (
    budapestTime.hour < 18 ||
    lastRestockSnapshot.val() === budapestTime.day
  ) {
    return currentStock;
  }
  const databaseReference = ref(database);

  const transactionResult = await runTransaction(
    databaseReference,
    (currentData) => {
      if (!currentData) return currentData;

      const alreadyRestocked =
        currentData.shopRestock?.lastRestockDay === budapestTime.day;
      if (budapestTime.hour < 18 || alreadyRestocked) return currentData;

      currentData.shopStock ??= {};
      items.forEach((item) => {
        const itemId = String(item.id);
        const targetStock = getInitialStock(item.value);
        currentData.shopStock[itemId] = Math.max(
          Number(currentData.shopStock[itemId] ?? 0),
          targetStock,
        );
      });
      currentData.shopRestock = {
        lastRestockDay: budapestTime.day,
        lastRestockedAt: currentTimestamp,
      };

      return currentData;
    },
    { applyLocally: false },
  );

  return transactionResult.snapshot.val()?.shopStock ?? {};
}

export async function sellShopItem({ characterId, itemId }) {
  const normalizedCharacterId = String(characterId);
  const normalizedItemId = String(itemId);
  const databaseReference = ref(database);
  let failure = null;
  let sale = null;

  const databaseSnapshot = await get(databaseReference);
  if (!databaseSnapshot.exists()) {
    throw createPurchaseError("shop/unavailable", "The shop database is unavailable.");
  }

  const transactionResult = await runTransaction(
    databaseReference,
    (currentData) => {
      failure = null;
      sale = null;
      if (!currentData) return currentData;

      const characterEntry = getCollectionEntries(currentData.characters).find(
        ([, character]) => String(character.id) === normalizedCharacterId,
      );
      const itemEntry = getCollectionEntries(currentData.items).find(
        ([, item]) => String(item.id) === normalizedItemId,
      );
      const inventoryEntry = getCollectionEntries(currentData.inventory).find(
        ([, entry]) =>
          String(entry.characterId) === normalizedCharacterId &&
          String(entry.itemId) === normalizedItemId,
      );

      if (!characterEntry) {
        failure = createPurchaseError("shop/character-not-found", "The selected character no longer exists.");
        return;
      }
      if (!itemEntry) {
        failure = createPurchaseError("shop/item-not-found", "This item is no longer recognized by the merchant.");
        return;
      }
      if (!inventoryEntry) {
        failure = createPurchaseError("shop/item-not-owned", "The selected character no longer owns this item.");
        return;
      }

      const [characterKey, character] = characterEntry;
      const [, item] = itemEntry;
      const [inventoryKey, inventoryItem] = inventoryEntry;
      const itemValue = Number(item.value ?? 0);
      const quantity = Number(inventoryItem.quantity ?? 1);
      const salePrice = Math.floor(itemValue / 2);

      if (!Number.isFinite(itemValue) || itemValue < 0) {
        failure = createPurchaseError("shop/invalid-price", "This item has an invalid price.");
        return;
      }
      if (!Number.isFinite(quantity) || quantity < 1) {
        failure = createPurchaseError("shop/invalid-quantity", "This inventory entry has an invalid quantity.");
        return;
      }

      currentData.characters[characterKey] = {
        ...character,
        gold: Number(character.gold ?? 0) + salePrice,
      };
      currentData.shopStock ??= {};
      currentData.shopStock[normalizedItemId] =
        Number(currentData.shopStock[normalizedItemId] ?? 0) + 1;

      if (quantity > 1) {
        currentData.inventory[inventoryKey] = {
          ...inventoryItem,
          quantity: quantity - 1,
        };
      } else if (Array.isArray(currentData.inventory)) {
        currentData.inventory[inventoryKey] = null;
      } else {
        delete currentData.inventory[inventoryKey];
      }

      sale = { item, salePrice };
      return currentData;
    },
    { applyLocally: false },
  );

  if (!transactionResult.committed || !sale) {
    throw failure ?? createPurchaseError("shop/sale-cancelled", "The sale could not be completed.");
  }

  return sale;
}
