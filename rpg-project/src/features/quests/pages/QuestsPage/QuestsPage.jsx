import PageTitle from "../../../../components/PageTitle";
import { useState, useEffect } from "react";
import { getQuests, completeQuest } from "../../services/questService.js";
import "./QuestsPage.css";
import QuestCard from "../../components/QuestCard";

function QuestsPage() {
  const [quests, setQuests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");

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

  async function handleCompleteQuest(firebaseKey) {
    try {
      await completeQuest(firebaseKey);
      const updatedQuests = quests.map((quest) => {
        if (quest.firebaseKey === firebaseKey) {
          return { ...quest, completed: true };
        }
        return quest;
      });
      setQuests(updatedQuests);
    } catch (error) {
      console.error(error);
      setErrorMessage("Failed to complete quest.");
    }
  }

  const activeQuests = quests.filter((quest) => !quest.completed);
  const completedQuests = quests.filter((quest) => quest.completed);
  const showActiveQuest =
    selectedFilter === "all" || selectedFilter === "active";

  const showCompletedQuest =
    selectedFilter === "all" || selectedFilter === "completed";

  return (
    <section className="feature-page quests-page">
      <PageTitle
        title="Quests"
        description="Track active and completed quests."
      />

      <div className="quest-toolbar">
        <label htmlFor="quest-filter">Filter quests</label>
        <select
          id="quest-filter"
          className="quest-filter"
          value={selectedFilter}
          onChange={(event) => setSelectedFilter(event.target.value)}
        >
          <option value="all">All quests</option>
          <option value="active">Active</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <div className="feature-placeholder">
        {isLoading && <p>Loading quests...</p>}

        {errorMessage && <p>{errorMessage}</p>}

        {!isLoading && !errorMessage && (
          <div className="quest-sections">
            {showActiveQuest && (
              <div className="quest-section">
                <h2>Active Quests</h2>

                <p className="quest-count">
                  <span>{activeQuests.length}</span> quests awaiting brave heroes
                </p>

                {activeQuests.length > 0 ? (
                  <ul>
                    {activeQuests.map((quest) => (
                      <li key={quest.id}>
                        <QuestCard
                          quest={quest}
                          onComplete={handleCompleteQuest}
                        />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>No active quests found.</p>
                )}
              </div>
            )}

            {showCompletedQuest && (
              <div className="quest-section">
                <h2>Completed Quests</h2>

                <p className="quest-count">
                  <span>{completedQuests.length}</span> legends written
                </p>
                {completedQuests.length > 0 ? (
                  <ul>
                    {completedQuests.map((quest) => (
                      <li key={quest.id}>
                        <QuestCard quest={quest} />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>No completed quests found.</p>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export default QuestsPage;
