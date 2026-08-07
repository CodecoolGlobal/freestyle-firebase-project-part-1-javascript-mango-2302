import { formatEffectValue } from "../../utils/formatEffectValue.js";
import "./EventCard.css";

function getEffectTone(value) {
  if (value > 0) {
    return "event-effect-positive";
  }

  if (value < 0) {
    return "event-effect-negative";
  }

  return "event-effect-neutral";
}

function EventCard({ event }) {
  return (
    <article className={`event-card event-card-${event.type.toLowerCase()}`}>
      <div className="event-card-aura" aria-hidden="true" />

      <header className="event-card-header">
        <span className="event-type">
          <span className="event-type-orb" aria-hidden="true" />
          {event.type} event
        </span>

        <p className="event-card-eyebrow">A twist of fate</p>
        <h3>{event.title}</h3>
        <p className="event-description">{event.description}</p>
      </header>

      <div className="event-effects">
        <div className={`event-effect ${getEffectTone(event.effect.hp)}`}>
          <span>HP</span>
          <strong>{formatEffectValue(event.effect.hp)}</strong>
        </div>
        <div className={`event-effect ${getEffectTone(event.effect.mana)}`}>
          <span>MP</span>
          <strong>{formatEffectValue(event.effect.mana)}</strong>
        </div>
        <div className={`event-effect ${getEffectTone(event.effect.gold)}`}>
          <span>Gold</span>
          <strong>{formatEffectValue(event.effect.gold)}</strong>
        </div>
        <div className={`event-effect ${getEffectTone(event.effect.xp)}`}>
          <span>XP</span>
          <strong>{formatEffectValue(event.effect.xp)}</strong>
        </div>
      </div>
    </article>
  );
}

export default EventCard;
