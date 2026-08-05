import { useParams } from "react-router-dom";
import PageTitle from "../../../../components/PageTitle";
import "./DungeonDetailsPage.css";

function DungeonDetailsPage() {
  const { dungeonId } = useParams();

  return (
    <section className="feature-page">
      <PageTitle title="Dungeon details" description={`Selected dungeon: ${dungeonId}`} />
      <div className="feature-placeholder"><p>Dungeon details development starts here.</p></div>
    </section>
  );
}

export default DungeonDetailsPage;
