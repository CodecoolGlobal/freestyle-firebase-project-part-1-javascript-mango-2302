import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import LoadingSpinner from "../../../../components/LoadingSpinner";
import CharacterEquipment from "../../components/CharacterEquipment";
import CharacterInventory from "../../components/CharacterInventory";
import CharacterPortrait from "../../components/CharacterPortrait";
import CharacterSkills from "../../components/CharacterSkills";
import CharacterStats from "../../components/CharacterStats";
import getCharacterVitals from "../../utils/getCharacterVitals";
import {
  equipItem,
  unequipItem,
  getCharacterDetails,
} from "../../services/characterService";

import "./CharacterDetailsPage.css";

function CharacterDetailsPage() {
  const { characterId } = useParams();

  const [details, setDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleEquip(itemId) {
    try {
      await equipItem({ characterId, itemId });
      await loadDetails();
    } catch (error) {
      setErrorMessage(error.message);
    }
  }

  async function handleUnequip(slot) {
    try {
      await unequipItem({ characterId, slot });
      await loadDetails();
    } catch (error) {
      setErrorMessage(error.message);
    }
  }

  async function loadDetails() {
    try {
      const data = await getCharacterDetails(characterId);

      if (!data) {
        setErrorMessage("Character not found.");
        return;
      }

      setDetails(data);
    } catch (error) {
      console.error(error);
      setErrorMessage("Could not load character details.");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadDetails();
  }, [characterId]);

  if (isLoading) {
    return <LoadingSpinner message="Opening the character record..." />;
  }

  if (errorMessage || !details) {
    return (
      <section className="character-details-page character-details-page__error">
        <h1>Character unavailable</h1>
        <p>{errorMessage}</p>
        <Link to="/characters">Back to characters</Link>
      </section>
    );
  }

  const { character, inventory, skills } = details;
  const { currentHp, currentMana, maxHp, maxMana, hpPercent, manaPercent } =
    getCharacterVitals(character);

  const equippedItemIds = new Set(
    Object.values(character.equipment ?? {})
      .filter(Boolean)
      .map(String),
  );

  return (
    <section className="character-details-page">
      <Link className="character-details-page__back" to="/characters">
        ← Back to characters
      </Link>

      <header className="character-details-hero">
        <CharacterPortrait character={character} />

        <div className="character-details-hero__content">
          <p className="character-details-hero__eyebrow">Guild adventurer</p>
          <h1>{character.name}</h1>
          <p className="character-details-hero__subtitle">
            {character.class} · Level {character.level}
          </p>

          <div className="character-details-hero__resources">
            <div className="character-details-resource character-details-resource--health">
              <div>
                <span>HP</span>
                <strong>
                  {currentHp} / {maxHp}
                </strong>
              </div>
              <div>
                <span style={{ width: `${hpPercent}%` }} />
              </div>
            </div>
            <div className="character-details-resource character-details-resource--mana">
              <div>
                <span>Mana</span>
                <strong>
                  {currentMana} / {maxMana}
                </strong>
              </div>
              <div>
                <span style={{ width: `${manaPercent}%` }} />
              </div>
            </div>
          </div>

          <div className="character-details-hero__quick-stats">
            <span>{Number(character.attack ?? 0)} Attack</span>
            <span>{Number(character.defense ?? 0)} Defense</span>
            <span>{Number(character.gold ?? 0).toLocaleString()} Gold</span>
          </div>

          <p className="character-details-hero__description">
            A level {character.level} {character.class.toLowerCase()} currently
            awaiting the next guild assignment. Equipment and inventory are
            shown exactly as stored in Firebase.
          </p>
        </div>
      </header>

      <div className="character-details-layout">
        <div className="character-details-layout__main">
          <CharacterStats character={character} />
          <CharacterSkills skills={skills} />
          <CharacterInventory
            inventory={inventory}
            onEquip={handleEquip}
            equippedItemIds={equippedItemIds}
          />
        </div>

        <aside>
          <CharacterEquipment
            equipment={character.equipment}
            onUnequip={handleUnequip}
          />
        </aside>
      </div>
    </section>
  );
}

export default CharacterDetailsPage;
