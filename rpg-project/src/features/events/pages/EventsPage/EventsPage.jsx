import PageTitle from "../../../../components/PageTitle";
import { useState, useEffect } from "react";
import { getEvents, getRandomEvent } from "../../services/eventService.js";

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
    <section className="feature-page">
      <PageTitle
        title="Events"
        description="Discover unexpected events and their effects."
      />

      <div className="feature-placeholder">
        {isLoading ? (
          <p>Loading events...</p>
        ) : errorMessage ? (
          <p>{errorMessage}</p>
        ) : (
          <div>
            <p>Loaded events: {events.length}.</p>

            <button
              type="button"
              onClick={handleRandomEvent}
              disabled={events.length === 0}
            >
              Discover random event
            </button>

            {selectedEvent && (
              <div className="selected-event">
                <h2>{selectedEvent.title}</h2>
                <p>{selectedEvent.description}</p>
                <div className="event-effects">
                  <p>HP: {selectedEvent.hp}</p>
                  <p>MP: {selectedEvent.mp}</p>
                  <p>Gold: {selectedEvent.gold}</p>
                  <p>XP: {selectedEvent.xp}</p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export default EventsPage;
