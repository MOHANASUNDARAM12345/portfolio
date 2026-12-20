import React, { useEffect, useState } from "react";
import "./code.css";

const LINKS = [
  ["home", "Home"], ["about", "About"], ["skills", "Skills"], ["education", "Education"],
  ["projects", "Projects"], ["certificates", "Certifications"], ["achievements", "Achievements"],
  ["resume", "Resume"], ["contact", "Contact"],
];

function Header({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  useEffect(() => {
    const sections = LINKS.map(([id]) => document.getElementById(id)).filter(Boolean);
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);
  return (
    <header className="header">
      <a href="#home" className="logo" aria-label="Mohanasundaram V — home">
        <span className="logo-mark" aria-hidden="true">MV</span>
        <span className="logo-text">MOHANASUNDARAM&nbsp;V</span>
      </a>
      <button className="menu-btn" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}
        onClick={() => setOpen(!open)}><i className={`bx ${open ? "bx-x" : "bx-menu"}`}></i></button>
      <nav className={`navbar ${open ? "open" : ""}`} aria-label="Primary">
        {LINKS.map(([id, label]) => (
          <a key={id} href={`#${id}`} className={active === id ? "active" : ""} aria-current={active === id ? "true" : undefined}
            onClick={() => setOpen(false)}>{label}</a>
        ))}
        <button className="theme-toggle" onClick={onToggleTheme}
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          title={theme === "dark" ? "Light mode" : "Dark mode"}>
          <i className={`bx ${theme === "dark" ? "bx-sun" : "bx-moon"}`}></i>
        </button>
      </nav>
    </header>
  );
}
export default Header;
