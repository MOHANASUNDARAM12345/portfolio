import React, { useEffect, useState } from "react";

const LINKS = [
  ["home", "Home"], ["about", "About"], ["skills", "Skills"], ["projects", "Projects"],
  ["education", "Education"], ["certifications", "Certifications"], ["achievements", "Achievements"],
  ["resume", "Resume"], ["contact", "Contact"],
];

export default function Header({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    LINKS.forEach(([id]) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);
  return (
    <header className="header">
      <div className="header-in">
        <a href="#home" className="logo" aria-label="MOHANASUNDARAM V — home">
          <span className="logo-mark" aria-hidden="true">MV</span>
          <span className="logo-text">MOHANASUNDARAM&nbsp;V</span>
        </a>
        <button className="menu-btn" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}
          onClick={() => setOpen(!open)}><i className={`bx ${open ? "bx-x" : "bx-menu"}`} /></button>
        <nav className={`navbar ${open ? "open" : ""}`} aria-label="Primary">
          {LINKS.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? "active" : ""}
              aria-current={active === id ? "true" : undefined} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <button className="theme-toggle" onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Light mode" : "Dark mode"}>
            <i className={`bx ${theme === "dark" ? "bx-sun" : "bx-moon"}`} />
          </button>
        </nav>
      </div>
    </header>
  );
}
