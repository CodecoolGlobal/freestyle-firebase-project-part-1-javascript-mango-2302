import { useEffect, useState } from "react";

import PageTitle from "../../../../components/PageTitle";
import CharacterList from "../../components/CharacterList/CharacterList";
import { getCharacters } from "../../services/characterService";

import "./CharactersPage.css";

function CharactersPage() {
  const [characters, setCharacters] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadCharacters() {
      try {
        const characterData = await getCharacters();
        setCharacters(characterData);
      } catch (error) {
        setError("Could not load characters.");
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    }

    loadCharacters();
  }, []);

  return (
    <section>
      <PageTitle
        title="Characters"
        description="Browse and manage your adventurers."
      />

      {isLoading && <p>Loading characters…</p>}
      {error && <p>{error}</p>}
      {!isLoading && !error && <CharacterList characters={characters} />}
    </section>
  );
}

export default CharactersPage;
