import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-left">Admin Dashboard</div>

      <div className="navbar-right">
        <button className="nav-btn">Dashboard</button>
        <button className="nav-btn">Users</button>
        <button className="nav-btn">Settings</button>
        <div className="avatar">AD</div>
      </div>
    </nav>
  );
}

export default Navbar;
