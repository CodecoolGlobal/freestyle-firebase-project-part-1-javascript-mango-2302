import PageTitle from "../../../../components/PageTitle";
import { useState, useEffect } from "react";
import { getQuests } from "../../services/questService.js";
import "./QuestsPage.css";

function QuestsPage() {
  const [quests, setQuests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function loadQuests() {
      try {
        const loadedData = await getQuests();
        setQuests(loadedData);
      } catch (error) {
        console.error(error);
        setErrorMessage("Failed to load data!");
      } finally {
        setIsLoading(false);
      }
    }
    loadQuests();
  }, []);

  const activeQuests = quests.filter((quest) => !quest.completed);
  const completedQuests = quests.filter((quest) => quest.completed);

  return (
    <section className="feature-page">
      <PageTitle
        title="Quests"
        description="Track active and completed quests."
      />
      <div className="feature-placeholder">
        {isLoading && <p>Loading quests...</p>}

        {errorMessage && <p>{errorMessage}</p>}

        {!isLoading && !errorMessage && (
          <div>
            {activeQuests && <p>Active quests: {activeQuests.length}</p>}
            {completedQuests && (
              <p>Completed quests: {completedQuests.length}</p>
            )}
            <ul>
              {quests.map((quest) => (
                <li key={quest.id}>{quest.name}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

export default QuestsPage;
