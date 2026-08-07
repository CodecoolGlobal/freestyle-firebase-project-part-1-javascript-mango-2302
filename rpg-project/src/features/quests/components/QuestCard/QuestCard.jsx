import { useState } from "react";
import "./QuestCard.css";

const dungeonImages = import.meta.glob(
  "../../../../assets/dungeons/*.png",
  {
    eager: true,
    import: "default",
  },
);

const dungeonImageNames = {
  1: "goblin-cave.png",
  2: "skeleton-crypt.png",
  3: "spider-nest.png",
  4: "haunted-forest.png",
  5: "ancient-temple.png",
  6: "orc-camp.png",
  7: "forgotten-mine.png",
  8: "ice-cavern.png",
  9: "dragon-peak.png",
  10: "demon-fortress.png",
  11: "sunken-ruins.png",
  12: "ash-wastes.png",
  13: "prism-cavern.png",
  14: "blighted-swamp.png",
  15: "storm-citadel.png",
  16: "shadow-realm.png",
  17: "astral-observatory.png",
  18: "abyssal-prison.png",
  19: "titan-ruins.png",
  20: "final-throne.png",
};

function QuestCard({ quest, onComplete }) {
  const [isDetailsVisible, setIsDetailsVisible] = useState(false);
  const imageName = dungeonImageNames[quest.dungeonId];
  const dungeonImage = imageName
    ? dungeonImages[`../../../../assets/dungeons/${imageName}`]
    : null;

  return (
    <article
      className={`quest-card ${quest.completed ? "quest-card--completed" : ""}`}
    >
      <div
        className="quest-card-art"
        style={
          dungeonImage
            ? {
                backgroundImage: `linear-gradient(180deg, rgba(8, 7, 5, 0.08) 0%, rgba(8, 7, 5, 0.96) 100%), url("${dungeonImage}")`,
              }
            : undefined
        }
      >
        <span
          className={`quest-status ${
            quest.completed ? "quest-status-completed" : "quest-status-active"
          }`}
        >
          {quest.completed ? "Completed" : "Active"}
        </span>
        <div className="quest-card-heading">
          <span>Quest #{quest.id}</span>
          <h3>{quest.name}</h3>
        </div>
      </div>

      <div className="quest-card-body">
        <button
          className="quest-details-button"
          type="button"
          aria-expanded={isDetailsVisible}
          onClick={() => setIsDetailsVisible(!isDetailsVisible)}
        >
          {isDetailsVisible ? "Hide details" : "Show details"}
          <span aria-hidden="true">{isDetailsVisible ? "−" : "+"}</span>
        </button>

        {isDetailsVisible && (
          <div className="quest-details">
            <p className="quest-description">{quest.description}</p>

            <div className="quest-rewards">
              <div>
                <span>Required level</span>
                <strong>{quest.requiredLevel}</strong>
              </div>
              <div>
                <span>Gold</span>
                <strong>{quest.rewardGold}</strong>
              </div>
              <div>
                <span>XP</span>
                <strong>{quest.rewardXp}</strong>
              </div>
            </div>

            {!quest.completed && (
              <button
                className="quest-complete-button"
                type="button"
                onClick={() => onComplete(quest.firebaseKey)}
              >
                Complete quest
              </button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
export default QuestCard;
