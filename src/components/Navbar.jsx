import { useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <h3 className="logo">Sadha Shivam Pendem</h3>

      <div className="hamburger" onClick={() => setOpen(!open)}>
        ☰
      </div>

      <ul className={`nav-links ${open ? "open" : ""}`}>
        <li>
          <a href="#home" onClick={() => setOpen(false)}>Home</a>
        </li>
        <li>
          <a href="#specialties" onClick={() => setOpen(false)}>Specialities</a>
        </li>
        <li><a href="#skills" onClick={() => setOpen(false)}>Skills</a></li>
        <li><a href="#education" onClick={() => setOpen(false)}>Education</a></li>
        <li>
          <a href="#process" onClick={() => setOpen(false)}>Workflow</a>
        </li>
        <li>
          <a href="#projects" onClick={() => setOpen(false)}>Projects</a>
        </li>
        <li>
          <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
        </li>
      </ul>
    </nav>
  );
}
