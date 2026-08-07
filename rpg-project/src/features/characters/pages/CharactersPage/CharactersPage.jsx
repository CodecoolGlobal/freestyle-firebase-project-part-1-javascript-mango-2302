import { useEffect, useMemo, useState } from "react";

import LoadingSpinner from "../../../../components/LoadingSpinner";
import PageTitle from "../../../../components/PageTitle";
import CharacterList from "../../components/CharacterList";
import CharacterToolbar from "../../components/CharacterToolbar";
import { getCharacters } from "../../services/characterService";
import { filterCharacters } from "../../utils/filterCharacters";
import { sortCharacters } from "../../utils/sortCharacters";

import "./CharactersPage.css";

const initialFilters = {
  search: "",
  characterClass: "all",
  equipment: "all",
  sortBy: "name",
};

function CharactersPage() {
  const [characters, setCharacters] = useState([]);
  const [filters, setFilters] = useState(initialFilters);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function loadCharacters() {
      try {
        const characterData = await getCharacters();
        setCharacters(characterData);
      } catch (error) {
        console.error(error);
        setErrorMessage("Could not load the guild roster.");
      } finally {
        setIsLoading(false);
      }
    }

    loadCharacters();
  }, []);

  const classes = useMemo(
    () => [...new Set(characters.map((character) => character.class))].sort(),
    [characters],
  );

  const visibleCharacters = useMemo(() => {
    const filteredCharacters = filterCharacters(characters, filters);
    return sortCharacters(filteredCharacters, filters.sortBy);
  }, [characters, filters]);

  function updateFilter(name, value) {
    setFilters((currentFilters) => ({
      ...currentFilters,
      [name]: value,
    }));
  }

  if (isLoading) {
    return <LoadingSpinner message="Gathering the guild roster..." />;
  }

  return (
    <section className="characters-page">
      <div className="characters-page__hero">
        <PageTitle
          title="Characters"
          description="Browse, compare and inspect every adventurer in the guild."
        />
      </div>

      {errorMessage ? (
        <div className="characters-page__error" role="alert">
          <h2>Roster unavailable</h2>
          <p>{errorMessage}</p>
        </div>
      ) : (
        <>
          <CharacterToolbar
            filters={filters}
            classes={classes}
            resultCount={visibleCharacters.length}
            onChange={updateFilter}
            onReset={() => setFilters(initialFilters)}
          />
          <CharacterList characters={visibleCharacters} />
        </>
      )}
    </section>
  );
}

export default CharactersPage;
