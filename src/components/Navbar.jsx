import React from "react";
import { NavLink } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg luxury-navbar px-4">
      <div className="container-fluid">

        {/* Logo */}
        <NavLink className="navbar-brand fw-bold brand-logo" to="/">
          🤎 StyleVault
        </NavLink>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Links */}
        <div className="collapse navbar-collapse justify-content-end" id="navbarContent">
          <ul className="navbar-nav gap-4">

            <li className="nav-item">
              <NavLink className="nav-link" to="/">Home</NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/wardrobe">My Wardrobe</NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/planner">Planner</NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/dashboard">Analysis</NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="btn login-btn" to="/login">Login</NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="btn signup-btn" to="/signup">Sign Up</NavLink>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;