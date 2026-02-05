import { useState } from "react";
import "./Navbar.css";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  // 👇 function to close menu
  const handleLinkClick = () => {
    setOpen(false);
  };

  return (
    <nav className="navbar">
      <h3 className="logo">Sadha Shivam Pendem</h3>

      <div className="nav-right">
        <ThemeToggle />
        <div className="hamburger" onClick={() => setOpen(!open)}>
          ☰
        </div>
      </div>

      <ul className={`nav-links ${open ? "open" : ""}`}>
        <li><a href="#home" onClick={handleLinkClick}>Home</a></li>
        <li><a href="#specialties" onClick={handleLinkClick}>Specialities</a></li>
        <li><a href="#skills" onClick={handleLinkClick}>Skills</a></li>
        <li><a href="#process" onClick={handleLinkClick}>Workflow</a></li>
        <li><a href="#projects" onClick={handleLinkClick}>Projects</a></li>
        <li><a href="#education" onClick={handleLinkClick}>Education</a></li>
        <li><a href="#contact" onClick={handleLinkClick}>Contact</a></li>
      </ul>
    </nav>
  );
}
