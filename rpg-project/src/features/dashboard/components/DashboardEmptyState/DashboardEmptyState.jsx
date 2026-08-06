import dungeonsIcon from "../../../../assets/icons/dashboard/dungeons.svg";
import DashboardIcon from "../DashboardIcon";

import "./DashboardEmptyState.css";

function DashboardEmptyState() {
  return (
    <section className="dashboard-empty-state">
      <DashboardIcon src={dungeonsIcon} size="large" />
      <p className="dashboard-empty-eyebrow">The hall stands silent</p>
      <h2>No dungeon records found</h2>
      <p>Import the RPG data into Firebase to awaken the command hall.</p>
    </section>
  );
}

export default DashboardEmptyState;
