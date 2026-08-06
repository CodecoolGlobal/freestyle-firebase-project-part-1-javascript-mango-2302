import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import PageTitle from "../../../../components/PageTitle";
import CharacterStats from "../../components/CharacterStats/CharacterStats";
import CharacterSkills from "../../components/CharacterSkills/CharacterSkills";
import CharacterInventory from "../../components/CharacterInventory/CharacterInventory";
import { getCharacterDetails } from "../../services/characterService";

import "./CharacterDetailsPage.css";

function CharacterDetailsPage() {
  const { characterId } = useParams();

  const [details, setDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDetails() {
      try {
        const data = await getCharacterDetails(characterId);

        if (!data) {
          setError("Character not found.");
          return;
        }

        setDetails(data);
      } catch (error) {
        setError("Could not load character details.");
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    }

    loadDetails();
  }, [characterId]);

  if (isLoading) {
    return <p>Loading character…</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  const { character, inventory, skills } = details;

  return (
    <section>
      <PageTitle
        title={character.name}
        description={`${character.class} · Level ${character.level}`}
      />

      <CharacterStats character={character} />
      <CharacterSkills skills={skills} />
      <CharacterInventory inventory={inventory} />

      <Link to="/characters">Back to characters</Link>
    </section>
  );
}

export default CharacterDetailsPage;
