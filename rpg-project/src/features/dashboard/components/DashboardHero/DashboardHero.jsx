import runeIcon from "../../../../assets/icons/dashboard/rune.svg";
import DashboardIcon from "../DashboardIcon";

import "./DashboardHero.css";

function DashboardHero({ characterCount, availableDungeonCount }) {
  return (
    <section className="dashboard-hero">
      <div className="dashboard-hero-overlay" />

      <div className="dashboard-hero-content">
        <p className="dashboard-hero-eyebrow">Adventurer Command Hall</p>
        <h1>Shape the fate of your guild</h1>
        <p className="dashboard-hero-description">
          Assemble heroes, prepare expeditions and guide your company through
          the dangers waiting beyond the gate.
        </p>

        <div className="dashboard-hero-meta" aria-label="Guild status">
          <span>{characterCount} adventurers ready</span>
          <span>{availableDungeonCount} dungeons within reach</span>
        </div>
      </div>

      <div className="dashboard-hero-emblem">
        <DashboardIcon src={runeIcon} size="large" />
      </div>
    </section>
  );
}

export default DashboardHero;
