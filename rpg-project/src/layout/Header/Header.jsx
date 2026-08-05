import "./Header.css";

function Header() {
  return (
    <header className="app-header">
      <p className="app-header-title">RPG Dungeon Manager</p>

      <div className="app-header-user">
        <span>Guest adventurer</span>
      </div>
    </header>
  );
}

export default Header;
