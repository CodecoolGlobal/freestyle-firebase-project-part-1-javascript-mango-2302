import { useState } from "react";

import { logoutUser } from "../../services/authService.js";

import "./UserMenu.css";

function UserMenu() {
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    try {
      setLoggingOut(true);
      await logoutUser();
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <div className="user-menu">
      <button
        type="button"
        aria-label="Log out"
        onClick={handleLogout}
        disabled={loggingOut}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M10 4H5v16h5" />
          <path d="M14 8l4 4-4 4" />
          <path d="M18 12H9" />
        </svg>

        <span role="tooltip">{loggingOut ? "Leaving..." : "Log out"}</span>
      </button>
    </div>
  );
}

export default UserMenu;
