import { useEffect, useMemo, useState } from "react";

import LoadingSpinner from "../../../../components/LoadingSpinner";
import PageTitle from "../../../../components/PageTitle";
import { buyShopItem, getShopData } from "../../services/shopService.js";
import getItemImage from "../../utils/itemImages.js";

import "./ShopPage.css";

const INVENTORY_CAPACITY = 12;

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
  const [purchaseMessage, setPurchaseMessage] = useState(null);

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
      setPurchaseMessage({
        type: "success",
        text: `${purchasedItem.name} was added to ${selectedCharacter.name}'s inventory.`,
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
              {purchaseMessage.text}
            </div>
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
                const isPurchasing = purchasingItemId === item.id;
                const isPurchaseDisabled =
                  !selectedCharacter ||
                  !canAfford ||
                  !hasInventorySpace ||
                  purchasingItemId !== null;

                return (
                  <article
                    className={`shop-item-card ${
                      selectedCharacter && !canAfford
                        ? "shop-item-card--locked"
                        : ""
                    }`}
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
                    <div className="shop-item-card__type">{item.type}</div>
                    <div className="shop-item-card__image" aria-hidden="true">
                      {itemImage ? (
                        <img alt="" src={itemImage} />
                      ) : (
                        item.type?.charAt(0) ?? "?"
                      )}
                    </div>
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
        </>
      )}
    </section>
  );
}

export default ShopPage;
