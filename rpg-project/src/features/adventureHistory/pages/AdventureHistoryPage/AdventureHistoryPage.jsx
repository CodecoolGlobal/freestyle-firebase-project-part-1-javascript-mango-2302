import { useEffect, useState } from "react";

import LoadingSpinner from "../../../../components/LoadingSpinner";
import PageTitle from "../../../../components/PageTitle";
import { getCharacters } from "../../../characters/services/characterService.js";
import CharacterAdventureHistory from "../../components/CharacterAdventureHistory/CharacterAdventureHistory.jsx";
import mockAdventureHistory from "../../data/mockAdventureHistory.js";

import "./AdventureHistoryPage.css";

function AdventureHistoryPage() {
  const [characters, setCharacters] = useState([]);
  const [selectedCharacterId, setSelectedCharacterId] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function loadCharacters() {
      try {
        const characterData = await getCharacters();

        setCharacters(characterData);

        if (characterData.length > 0) {
          setSelectedCharacterId(String(characterData[0].id));
        }
      } catch (error) {
        console.error(error);
        setErrorMessage("Could not open the guild chronicles.");
      } finally {
        setIsLoading(false);
      }
    }

    loadCharacters();
  }, []);

  const selectedCharacter = characters.find(
    (character) => String(character.id) === selectedCharacterId,
  );

  const selectedAdventures = mockAdventureHistory.filter(
    (adventure) => String(adventure.characterId) === selectedCharacterId,
  );

  if (isLoading) {
    return <LoadingSpinner message="Opening the guild chronicles..." />;
  }

  return (
    <section className="feature-page adventure-history-page">
      <PageTitle
        title="Adventure History"
        description="Discover each adventurer's victories, defeats and deeds written in blood."
      />

      {errorMessage && (
        <p className="adventure-history-page__error" role="alert">
          {errorMessage}
        </p>
      )}

      {!errorMessage && characters.length === 0 && (
        <p className="adventure-history-page__empty">
          No adventurers were found.
        </p>
      )}

      {!errorMessage && characters.length > 0 && (
        <>
          <div className="adventure-history-page__test-selector">
            <label htmlFor="history-character">Temporary test character:</label>

            <select
              id="history-character"
              value={selectedCharacterId}
              onChange={(event) => setSelectedCharacterId(event.target.value)}
            >
              {characters.map((character) => (
                <option key={character.id} value={character.id}>
                  {character.name} — Level {character.level} {character.class}
                </option>
              ))}
            </select>

            <span>
              This selector will later use the globally selected character.
            </span>
          </div>

          {selectedCharacter && (
            <CharacterAdventureHistory
              character={selectedCharacter}
              adventures={selectedAdventures}
            />
          )}
        </>
      )}
    </section>
  );
}

export default AdventureHistoryPage;
