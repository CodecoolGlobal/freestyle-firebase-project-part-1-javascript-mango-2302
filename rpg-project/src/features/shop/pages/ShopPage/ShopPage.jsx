import { useEffect, useMemo, useState } from "react";

import LoadingSpinner from "../../../../components/LoadingSpinner";
import PageTitle from "../../../../components/PageTitle";
import {
  buyShopItem,
  getShopData,
  sellShopItem,
} from "../../services/shopService.js";
import getItemImage from "../../utils/itemImages.js";

import "./ShopPage.css";

const INVENTORY_CAPACITY = 12;
const PURCHASE_LINES = [
  "A fine choice, adventurer.",
  "May it serve you better than its previous owner.",
  "Spend it wisely — gold has a habit of vanishing.",
  "Quality like this is difficult to find beyond these walls.",
];
const SALE_LINES = [
  "I can only offer half its value. Business is business.",
  "A fair trade — assuming nobody asks where it came from.",
  "I know a collector who might appreciate this.",
  "Your coin purse looks healthier already.",
];

function getMerchantLine(lines) {
  return lines[Math.floor(Math.random() * lines.length)];
}

function ShopPage() {
  const [shopData, setShopData] = useState({
    items: [],
    characters: [],
    inventory: [],
  });
  const [selectedCharacterId, setSelectedCharacterId] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [purchasingItemId, setPurchasingItemId] = useState(null);
  const [sellingItemId, setSellingItemId] = useState(null);
  const [purchaseMessage, setPurchaseMessage] = useState(null);
  const [detailsItem, setDetailsItem] = useState(null);

  useEffect(() => {
    async function loadShopData() {
      try {
        const data = await getShopData();
        setShopData(data);
      } catch (error) {
        console.error(error);
        setErrorMessage("The merchant could not load the shop inventory.");
      } finally {
        setIsLoading(false);
      }
    }

    loadShopData();
  }, []);

  useEffect(() => {
    if (!detailsItem) return undefined;

    function closeOnEscape(event) {
      if (event.key === "Escape") setDetailsItem(null);
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [detailsItem]);

  useEffect(() => {
    let timeoutId;

    function scheduleRestockRefresh() {
      const now = new Date();
      const nextRestock = new Date(now);
      nextRestock.setHours(18, 0, 0, 0);
      if (nextRestock <= now) nextRestock.setDate(nextRestock.getDate() + 1);

      timeoutId = window.setTimeout(async () => {
        try {
          setShopData(await getShopData());
          setPurchaseMessage({
            type: "success",
            text: "The Gilded Griffin has been restocked.",
            merchantLine: "Fresh wares have arrived. Take a look before they disappear.",
          });
        } catch (error) {
          console.error(error);
        }
        scheduleRestockRefresh();
      }, nextRestock.getTime() - now.getTime());
    }

    scheduleRestockRefresh();
    return () => window.clearTimeout(timeoutId);
  }, []);

  const itemTypes = useMemo(
    () => [
      "All",
      ...new Set(shopData.items.map((item) => item.type).filter(Boolean)),
    ],
    [shopData.items],
  );

  const visibleItems = useMemo(
    () => {
      return shopData.items
        .filter((item) => selectedType === "All" || item.type === selectedType)
        .sort(
          (firstItem, secondItem) =>
            Number(firstItem.value ?? 0) - Number(secondItem.value ?? 0),
        );
    },
    [selectedType, shopData.items],
  );

  const selectedCharacter = shopData.characters.find(
    (character) => String(character.id) === selectedCharacterId,
  );

  const inventorySlots = selectedCharacter
    ? shopData.inventory.filter(
        (entry) => String(entry.characterId) === selectedCharacterId,
      ).length
    : 0;

  const selectedInventory = useMemo(() => {
    if (!selectedCharacterId) return [];

    return shopData.inventory
      .filter((entry) => String(entry.characterId) === selectedCharacterId)
      .map((entry) => ({
        ...entry,
        item: shopData.items.find(
          (item) => String(item.id) === String(entry.itemId),
        ),
      }))
      .filter((entry) => entry.item)
      .sort(
        (firstEntry, secondEntry) =>
          Number(firstEntry.item.value ?? 0) -
          Number(secondEntry.item.value ?? 0),
      );
  }, [selectedCharacterId, shopData.inventory, shopData.items]);

  async function handlePurchase(item) {
    if (!selectedCharacter) {
      return;
    }

    setPurchasingItemId(item.id);
    setPurchaseMessage(null);

    try {
      const purchasedItem = await buyShopItem({
        characterId: selectedCharacter.id,
        itemId: item.id,
      });
      const refreshedData = await getShopData();

      setShopData(refreshedData);
      setDetailsItem(null);
      setPurchaseMessage({
        type: "success",
        text: `${purchasedItem.name} was added to ${selectedCharacter.name}'s inventory.`,
        merchantLine: getMerchantLine(PURCHASE_LINES),
      });
    } catch (error) {
      console.error(error);
      setPurchaseMessage({
        type: "error",
        text: error.message || "The purchase could not be completed.",
      });
    } finally {
      setPurchasingItemId(null);
    }
  }

  async function handleSale(item) {
    if (!selectedCharacter) return;

    setSellingItemId(item.id);
    setPurchaseMessage(null);

    try {
      const { salePrice } = await sellShopItem({
        characterId: selectedCharacter.id,
        itemId: item.id,
      });
      setShopData(await getShopData());
      setPurchaseMessage({
        type: "success",
        text: `${selectedCharacter.name} sold ${item.name} for ${salePrice.toLocaleString()} gold.`,
        merchantLine: getMerchantLine(SALE_LINES),
      });
    } catch (error) {
      console.error(error);
      setPurchaseMessage({
        type: "error",
        text: error.message || "The sale could not be completed.",
      });
    } finally {
      setSellingItemId(null);
    }
  }

  if (isLoading) {
    return <LoadingSpinner message="The merchant is arranging the wares..." />;
  }

  return (
    <section className="shop-page">
      <PageTitle
        title="The Gilded Griffin"
        description="Choose an adventurer and browse equipment for the next expedition."
      />

      {errorMessage ? (
        <div className="shop-state shop-state--error" role="alert">
          <h2>Shop unavailable</h2>
          <p>{errorMessage}</p>
        </div>
      ) : (
        <>
          <section className="shop-counter" aria-labelledby="shopper-heading">
            <div>
              <p className="shop-eyebrow">Current customer</p>
              <h2 id="shopper-heading">Who is shopping?</h2>
              <small className="shop-restock-note">
                Daily restock at 18:00
              </small>
            </div>

            <label className="shop-character-select">
              <span>Adventurer</span>
              <select
                value={selectedCharacterId}
                onChange={(event) => {
                  setSelectedCharacterId(event.target.value);
                  setPurchaseMessage(null);
                }}
              >
                <option value="">Select a character</option>
                {shopData.characters.map((character) => (
                  <option key={character.id} value={character.id}>
                    {character.name} — {Number(character.gold ?? 0).toLocaleString()} gold
                  </option>
                ))}
              </select>
            </label>

            <div className="shop-wallet" aria-live="polite">
              <span>Coin purse</span>
              <strong>
                {selectedCharacter
                  ? Number(selectedCharacter.gold ?? 0).toLocaleString()
                  : "—"}
              </strong>
              <small>gold</small>
            </div>

            <div className="shop-inventory-status">
              <span>Backpack</span>
              <strong>
                {selectedCharacter ? inventorySlots : "—"} / {INVENTORY_CAPACITY}
              </strong>
              <small>slots</small>
            </div>
          </section>

          {purchaseMessage && (
            <div
              className={`shop-purchase-message shop-purchase-message--${purchaseMessage.type}`}
              role={purchaseMessage.type === "error" ? "alert" : "status"}
            >
              <span>{purchaseMessage.text}</span>
              {purchaseMessage.merchantLine && (
                <q>{purchaseMessage.merchantLine}</q>
              )}
            </div>
          )}

          {selectedCharacter && (
            <section className="shop-sell-panel" aria-labelledby="sell-heading">
              <div className="shop-sell-panel__heading">
                <div>
                  <p className="shop-eyebrow">Merchant buyback</p>
                  <h2 id="sell-heading">Sell from backpack</h2>
                </div>
                <p>Items sell for half price.</p>
              </div>

              {selectedInventory.length > 0 ? (
                <div className="shop-sell-list">
                  {selectedInventory.map((entry) => {
                    const salePrice = Math.floor(
                      Number(entry.item.value ?? 0) / 2,
                    );
                    const isSelling = sellingItemId === entry.item.id;
                    const isBusy =
                      purchasingItemId !== null || sellingItemId !== null;

                    return (
                      <article className="shop-sell-item" key={entry.id}>
                        <img alt="" src={getItemImage(entry.item.id)} />
                        <div>
                          <strong>{entry.item.name}</strong>
                          <span>Owned: {Number(entry.quantity ?? 1)}</span>
                        </div>
                        <button
                          disabled={isBusy}
                          onClick={() => handleSale(entry.item)}
                          type="button"
                        >
                          {isSelling
                            ? "Selling..."
                            : `Sell 1 for ${salePrice.toLocaleString()} gold`}
                        </button>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <p className="shop-sell-panel__empty">
                  This adventurer's backpack is empty.
                </p>
              )}
            </section>
          )}

          <nav className="shop-filters" aria-label="Filter shop items">
            {itemTypes.map((type) => (
              <button
                className={selectedType === type ? "is-active" : ""}
                key={type}
                onClick={() => setSelectedType(type)}
                type="button"
              >
                {type}
              </button>
            ))}
          </nav>

          {visibleItems.length > 0 ? (
            <div className="shop-grid">
              {visibleItems.map((item) => {
                const itemImage = getItemImage(item.id);
                const inventoryEntry = selectedCharacter
                  ? shopData.inventory.find(
                      (entry) =>
                        String(entry.characterId) === selectedCharacterId &&
                        String(entry.itemId) === String(item.id),
                    )
                  : null;
                const canAfford =
                  selectedCharacter &&
                  Number(selectedCharacter.gold ?? 0) >= Number(item.value ?? 0);
                const hasInventorySpace =
                  Boolean(inventoryEntry) || inventorySlots < INVENTORY_CAPACITY;
                const isOutOfStock = Number(item.stock ?? 0) < 1;
                const isPurchasing = purchasingItemId === item.id;
                const isPurchaseDisabled =
                  !selectedCharacter ||
                  isOutOfStock ||
                  !canAfford ||
                  !hasInventorySpace ||
                  purchasingItemId !== null ||
                  sellingItemId !== null;

                return (
                  <article
                    className={`shop-item-card ${
                      selectedCharacter && !canAfford
                        ? "shop-item-card--locked"
                        : ""
                    } ${isOutOfStock ? "shop-item-card--sold-out" : ""} shop-item-card--${String(
                      item.rarity ?? "common",
                    ).toLowerCase()}`}
                    key={item.id}
                  >
                    {selectedCharacter && !canAfford && (
                      <div
                        aria-label={`Requires ${Number(item.value ?? 0).toLocaleString()} gold`}
                        className="shop-item-card__lock"
                        title="Not enough gold"
                      >
                        <span aria-hidden="true">🔒</span>
                      </div>
                    )}
                    <div className="shop-item-card__image" aria-hidden="true">
                      {itemImage ? (
                        <img alt="" src={itemImage} />
                      ) : (
                        item.type?.charAt(0) ?? "?"
                      )}
                    </div>
                    <div className="shop-item-card__meta">
                      <span className="shop-item-card__rarity">
                        {item.rarity}
                      </span>
                      <span
                        className={`shop-item-card__stock ${
                          isOutOfStock ? "is-empty" : ""
                        }`}
                      >
                        {isOutOfStock ? "Out of stock" : `${item.stock} in stock`}
                      </span>
                    </div>
                    <div className="shop-item-card__type">{item.type}</div>
                    <h2 className="shop-item-card__name">{item.name}</h2>

                    <dl className="shop-item-card__stats">
                      <div>
                        <dt>Attack</dt>
                        <dd>{Number(item.attack ?? 0)}</dd>
                      </div>
                      <div>
                        <dt>Defense</dt>
                        <dd>{Number(item.defense ?? 0)}</dd>
                      </div>
                    </dl>

                    <button
                      className="shop-item-card__details"
                      onClick={() => setDetailsItem(item)}
                      type="button"
                    >
                      View details
                    </button>

                    <footer>
                      <p>
                        <strong>{Number(item.value ?? 0).toLocaleString()}</strong>
                        <span> gold</span>
                      </p>
                      <button
                        disabled={isPurchaseDisabled}
                        onClick={() => handlePurchase(item)}
                        type="button"
                      >
                        {!selectedCharacter
                          ? "Choose character"
                          : isOutOfStock
                            ? "Out of stock"
                            : !canAfford
                            ? "Not enough gold"
                            : !hasInventorySpace
                              ? "Backpack full"
                              : isPurchasing
                                ? "Purchasing..."
                                : inventoryEntry
                                  ? `Buy more (×${inventoryEntry.quantity ?? 1})`
                                  : "Buy item"}
                      </button>
                    </footer>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="shop-state">
              <h2>No wares found</h2>
              <p>The merchant has nothing in this category yet.</p>
            </div>
          )}

          {detailsItem && (
            <div
              className="shop-modal-backdrop"
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) setDetailsItem(null);
              }}
              role="presentation"
            >
              <section
                aria-labelledby="item-details-title"
                aria-modal="true"
                className={`shop-item-modal shop-item-modal--${String(
                  detailsItem.rarity ?? "common",
                ).toLowerCase()}`}
                role="dialog"
              >
                <button
                  aria-label="Close item details"
                  className="shop-item-modal__close"
                  onClick={() => setDetailsItem(null)}
                  type="button"
                >
                  ×
                </button>
                <div className="shop-item-modal__image">
                  <img alt={detailsItem.name} src={getItemImage(detailsItem.id)} />
                </div>
                <div className="shop-item-modal__content">
                  <p className="shop-item-modal__rarity">
                    {detailsItem.rarity} {detailsItem.type}
                  </p>
                  <h2 id="item-details-title">{detailsItem.name}</h2>
                  <p className="shop-item-modal__description">
                    {detailsItem.description}
                  </p>
                  <dl className="shop-item-modal__stats">
                    <div><dt>Attack</dt><dd>{Number(detailsItem.attack ?? 0)}</dd></div>
                    <div><dt>Defense</dt><dd>{Number(detailsItem.defense ?? 0)}</dd></div>
                    <div><dt>Price</dt><dd>{Number(detailsItem.value ?? 0).toLocaleString()} gold</dd></div>
                    <div><dt>Stock</dt><dd>{Number(detailsItem.stock ?? 0)}</dd></div>
                  </dl>
                  <button
                    disabled={
                      !selectedCharacter ||
                      Number(detailsItem.stock ?? 0) < 1 ||
                      Number(selectedCharacter.gold ?? 0) < Number(detailsItem.value ?? 0) ||
                      purchasingItemId !== null ||
                      sellingItemId !== null
                    }
                    onClick={() => handlePurchase(detailsItem)}
                    type="button"
                  >
                    {!selectedCharacter ? "Choose a character first" : "Buy item"}
                  </button>
                </div>
              </section>
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default ShopPage;
