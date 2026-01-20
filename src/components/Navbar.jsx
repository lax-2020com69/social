import React, { useState, useEffect } from "react";

function Navbar({ setActivePage, setSearchQuery, onLogout }) {
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const storedData = localStorage.getItem("userData");
    if (storedData) {
      const userData = JSON.parse(storedData);
      setUserName(userData.name);
    }
  }, []);

  return (
    <nav className="navbar upgraded">
      <div className="logo">MySocial</div>
      <div className="navbar-center">
        <input 
          type="text" 
          placeholder="Search..." 
          className="search-bar" 
          onChange={(e) => setSearchQuery(e.target.value)} 
        />
      </div>
      <div className="nav-icons">
        {userName && <span className="user-greeting">Hello, {userName}!</span>}
        <span className="icon" onClick={() => setActivePage("Notifications")}>🔔<span className="badge">3</span></span>
        <span className="icon" onClick={() => setActivePage("Profile")}>👤</span>
        <span className="icon" onClick={onLogout}>🚪</span>
      </div>
    </nav>
  );
}

export default Navbar;
