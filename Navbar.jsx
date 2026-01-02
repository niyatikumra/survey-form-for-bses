import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      {/* LEFT */}
      <div className="navbar-left">
        <img src="/logo.png" alt="BSES" className="logo" />
      </div>

      {/* CENTER */}
      <div className="navbar-center">
        Customer Satisfaction (CSAT) Survey
      </div>

      {/* RIGHT */}
      <div className="navbar-right">
        <div className="user-info">
          <span className="user-name">Hi user</span>
          <span className="user-role">admin</span>
        </div>
        <span className="dropdown">▾</span>
      </div>
    </header>
  );
}

export default Navbar;
