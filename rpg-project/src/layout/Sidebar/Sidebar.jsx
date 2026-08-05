import { NavLink } from "react-router-dom";

import { navigationItems } from "./navigationItems.js";

import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <h1>Dungeon Manager</h1>
        <p>React Edition</p>
      </div>

      <nav className="sidebar-navigation">
        {navigationItems.map((navigationItem) => (
          <NavLink
            key={navigationItem.path}
            to={navigationItem.path}
            className={({ isActive }) =>
              isActive ? "sidebar-link sidebar-link-active" : "sidebar-link"
            }
          >
            {navigationItem.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
