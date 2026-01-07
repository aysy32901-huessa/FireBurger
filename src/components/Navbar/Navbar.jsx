import React, { useState } from "react";
import "./Navbar.css";

const Navbar = () => {
  const [isDark, setIsDark] = useState(true); // Dark Mode by default
  const [menuOpen, setMenuOpen] = useState(false); // Mobile Menu

const toggleDarkMode = () => {
  setIsDark(!isDark);
};


  return (
    <nav className={isDark ? "navbar dark" : "navbar light"}>
      <div className="logo">FireBurger</div>

      {/* Desktop Links */}
      <ul className="nav-links">
        <li><a href="#hero">Home</a></li>
        <li><a href="#menu">Menu</a></li>
        <li><a href="#best-sellers">Best Sellers</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      {/* Dark Mode Button */}
      <button className="dark-btn" onClick={toggleDarkMode}>
        {isDark ? "Dark Mode" : "Light Mode"}
      </button>
    </nav>
  );
};

export default Navbar;
