import PageTitle from "../../../../components/PageTitle";
import { useState, useEffect } from "react";
import {
  getEvents,
  getRandomEvent,
  updateCharacterAfterEvent,
} from "../../services/eventService.js";
import EventCard from "../../components/EventCard";
import { getCharacters } from "../../../characters/services/characterService.js";
import { calculateEventResult } from "../../utils/calculateEventResult.js";

import "./EventsPage.css";

const EVENT_COOLDOWN_MS = 24 * 60 * 60 * 1000;

function EventsPage() {
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [characters, setCharacters] = useState([]);
  const [selectedCharacterId, setSelectedCharacterId] = useState("");
  const [isApplyingEvent, setIsApplyingEvent] = useState(false);
  const [currentTime, setCurrentTime] = useState(() => Date.now());
  const [eventResult, setEventResult] = useState(null);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentTime(Date.now());
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    async function loadEvents() {
      try {
        const loadedData = await getEvents();
        setEvents(loadedData);
        const loadedCharacters = await getCharacters();
        setCharacters(loadedCharacters);
      } catch (error) {
        console.error(error);
        setErrorMessage("Failed to load events!");
      } finally {
        setIsLoading(false);
      }
    }
    loadEvents();
  }, []);

  const selectedCharacter = characters.find(
    (character) => String(character.id) === selectedCharacterId,
  );

  const nextEventAt = Number(selectedCharacter?.nextEventAt ?? 0);
  const isCooldownActive = nextEventAt > currentTime;

  const remainingTime = Math.max(0, nextEventAt - currentTime);
  const remainingSeconds = Math.floor(remainingTime / 1000);

  const hours = Math.floor(remainingSeconds / 3600);
  const minutes = Math.floor(remainingSeconds / 60) % 60;
  const seconds = remainingSeconds % 60;

  const countdownText =
    `Next event available in: ` +
    `${String(hours).padStart(2, "0")}:` +
    `${String(minutes).padStart(2, "0")}:` +
    `${String(seconds).padStart(2, "0")}`;

  async function handleRandomEvent() {
    const randomEvent = getRandomEvent(events);

    if (!selectedCharacter || !randomEvent) {
      return;
    }

    const cooldownEnd = Number(selectedCharacter.nextEventAt ?? 0);
    if (Date.now() < cooldownEnd) {
      return;
    }

    setIsApplyingEvent(true);
    setErrorMessage("");

    const nextEventAt = Date.now() + EVENT_COOLDOWN_MS;

    try {
      const updatedStats = {
        ...calculateEventResult(selectedCharacter, randomEvent),
        nextEventAt,
      };

      await updateCharacterAfterEvent(
        selectedCharacter.firebaseKey,
        updatedStats,
      );

      setCharacters((currentCharacters) =>
        currentCharacters.map((character) => {
          if (character.firebaseKey === selectedCharacter.firebaseKey) {
            return { ...character, ...updatedStats };
          }

          return character;
        }),
      );

      const leveledUp = updatedStats.level > selectedCharacter.level;
      const isDead = updatedStats.currentHp === 0;

      setEventResult({
        characterName: selectedCharacter.name,
        previousStats: selectedCharacter,
        updatedStats,
        leveledUp,
        isDead,
      });

      setSelectedEvent(randomEvent);
    } catch (error) {
      console.log(error);
      setErrorMessage("Failed to apply the event.");
    } finally {
      setIsApplyingEvent(false);
    }
  }

  return (
    <section className="feature-page events-page">
      <PageTitle
        title="Events"
        description="Discover unexpected events and their effects."
      />

      <div className="events-content">
        {isLoading ? (
          <p className="events-message">Reading the threads of fate...</p>
        ) : errorMessage ? (
          <p className="events-message events-message-error">{errorMessage}</p>
        ) : (
          <div className="events-stage">
            <div className="event-oracle">
              <div className="event-oracle-copy">
                <span className="event-oracle-label">The wheel of fate</span>
                <h2>What awaits beyond the veil?</h2>
                <p>
                  {events.length} possible encounters linger in the shadows.
                </p>
              </div>

              <div className="event-character-picker">
                <label htmlFor="event-character-select">
                  Choose your champion
                </label>

                <div className="event-select-frame">
                  <select
                    id="event-character-select"
                    value={selectedCharacterId}
                    onChange={(event) =>
                      setSelectedCharacterId(event.target.value)
                    }
                  >
                    <option value="">Select a character</option>

                    {characters.map((character) => (
                      <option key={character.id} value={character.id}>
                        {character.name} - Level {character.level}
                      </option>
                    ))}
                  </select>
                </div>

                {selectedCharacter && isCooldownActive && (
                  <p className="event-cooldown">{countdownText}</p>
                )}
              </div>

              <button
                className="event-discover-button"
                type="button"
                onClick={handleRandomEvent}
                disabled={
                  events.length === 0 ||
                  !selectedCharacterId ||
                  isApplyingEvent ||
                  isCooldownActive
                }
              >
                <span className="event-button-icon" aria-hidden="true">
                  ✦
                </span>

                {isApplyingEvent
                  ? "Fate is unfolding..."
                  : selectedEvent
                    ? "Reveal another event"
                    : "Reveal your fate"}

                {isApplyingEvent && (
                  <span className="event-button-loading" aria-hidden="true">
                    ⏳
                  </span>
                )}
              </button>
            </div>

            <div className="event-result" aria-live="polite">
              {selectedEvent ? (
                <div className="event-reveal-stack">
                  <EventCard key={selectedEvent.id} event={selectedEvent} />

                  {eventResult && (
                    <section
                      className={`event-result-summary${
                        eventResult.isDead
                          ? " is-death"
                          : eventResult.leveledUp
                            ? " is-level-up"
                            : ""
                      }`}
                    >
                      <header className="event-result-summary__header">
                        <div>
                          <span>Fate's aftermath</span>
                          <h4>{eventResult.characterName}'s outcome</h4>
                        </div>

                        <span
                          className="event-result-summary__seal"
                          aria-hidden="true"
                        >
                          &#10022;
                        </span>
                      </header>

                      <div className="event-result-stats">
                        <article className="event-result-stat event-result-stat--hp">
                          <span>Health</span>
                          <div>
                            <strong>
                              {eventResult.previousStats.currentHp}
                            </strong>
                            <span aria-hidden="true">&rarr;</span>
                            <strong>
                              {eventResult.updatedStats.currentHp}
                            </strong>
                          </div>
                        </article>

                        <article className="event-result-stat event-result-stat--mana">
                          <span>Mana</span>
                          <div>
                            <strong>
                              {eventResult.previousStats.currentMana}
                            </strong>
                            <span aria-hidden="true">&rarr;</span>
                            <strong>
                              {eventResult.updatedStats.currentMana}
                            </strong>
                          </div>
                        </article>

                        <article className="event-result-stat event-result-stat--gold">
                          <span>Gold</span>
                          <div>
                            <strong>{eventResult.previousStats.gold}</strong>
                            <span aria-hidden="true">&rarr;</span>
                            <strong>{eventResult.updatedStats.gold}</strong>
                          </div>
                        </article>

                        <article className="event-result-stat event-result-stat--xp">
                          <span>Experience</span>
                          <div>
                            <strong>{eventResult.previousStats.xp}</strong>
                            <span aria-hidden="true">&rarr;</span>
                            <strong>{eventResult.updatedStats.xp}</strong>
                          </div>
                        </article>
                      </div>

                      {eventResult.leveledUp && (
                        <p className="event-result-level-up">
                          <span aria-hidden="true">&#10022;</span>
                          {eventResult.characterName} ascended from level{" "}
                          <strong>{eventResult.previousStats.level}</strong>
                          {" ⭢ "} level
                          <strong>{eventResult.updatedStats.level}</strong>
                        </p>
                      )}

                      {eventResult.isDead && (
                        <p className="event-result-death">
                          <span aria-hidden="true">&#9760;</span>
                          <strong>
                            {eventResult.characterName} has fallen.
                          </strong>
                          The event reduced their health to zero.
                        </p>
                      )}
                    </section>
                  )}
                </div>
              ) : (
                <div className="event-empty-state">
                  <span aria-hidden="true">✧</span>
                  <h3>The path is still unwritten</h3>
                  <p>Call upon fate to reveal your next encounter.</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default EventsPage;
