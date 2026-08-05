import { useParams } from "react-router-dom";

import PageTitle from "../../../../components/PageTitle";

import "./CharacterDetailsPage.css";

function CharacterDetailsPage() {
  const { characterId } = useParams();

  return (
    <section>
      <PageTitle
        title="Character details"
        description={`Selected character: ${characterId}`}
      />

      <p>Character details development starts here.</p>
    </section>
  );
}

export default CharacterDetailsPage;
