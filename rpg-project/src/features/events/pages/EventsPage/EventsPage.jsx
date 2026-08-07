import PageTitle from "../../../../components/PageTitle";
import { useState, useEffect } from "react";
import { getEvents, getRandomEvent } from "../../services/eventService.js";
import EventCard from "../../components/EventCard";

import "./EventsPage.css";

function EventsPage() {
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [selectedEvent, setSelectedEvent] = useState(null);

  useEffect(() => {
    async function loadEvents() {
      try {
        const loadedData = await getEvents();
        setEvents(loadedData);
      } catch (error) {
        console.error(error);
        setErrorMessage("Failed to load events!");
      } finally {
        setIsLoading(false);
      }
    }
    loadEvents();
  }, []);

  function handleRandomEvent() {
    const randomEvent = getRandomEvent(events);
    setSelectedEvent(randomEvent);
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
                <p>{events.length} possible encounters linger in the shadows.</p>
              </div>

              <button
                className="event-discover-button"
                type="button"
                onClick={handleRandomEvent}
                disabled={events.length === 0}
              >
                <span className="event-button-icon" aria-hidden="true">
                  ✦
                </span>
                {selectedEvent ? "Reveal another event" : "Reveal your fate"}
              </button>
            </div>

            <div className="event-result" aria-live="polite">
              {selectedEvent ? (
                <EventCard key={selectedEvent.id} event={selectedEvent} />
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
