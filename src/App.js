import React, { useEffect, useState } from "react";
import Header from "./Header";
import Home from "./Home";
import About from "./About";
import Skills from "./Skills";
import Projects from "./Projects";
import Education from "./Education";
import Certifications from "./Certifications";
import Achievements from "./Achievements";
import Resume from "./Resume";
import Contact from "./Contact";
import Footer from "./Footer";
import { Cursor, Loader, ScrollProgress, ScrollTop } from "./fx";
import "./design.css";

const MARQUEE = ["Java", "Python", "React.js", "Spring Boot", "MySQL", "PostgreSQL", "JavaScript", "REST APIs", "Git", "GitHub"];

function getInitialTheme() {
  try { return localStorage.getItem("theme") || document.documentElement.dataset.theme || "light"; }
  catch (e) { return "light"; }
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch (e) { /* private mode */ }
  }, [theme]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(() => setLoading(false), reduced ? 150 : 1000);
    return () => clearTimeout(t);
  }, []);

  if (loading) return <Loader />;

  return (
    <>
      <Cursor />
      <ScrollProgress />
      <Header theme={theme} onToggleTheme={() => setTheme(theme === "dark" ? "light" : "dark")} />
      <main>
        <Home />
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((n) => (
              <span key={n}>{MARQUEE.map((t) => <React.Fragment key={t}>{t}<i className="bx bx-diamond" /></React.Fragment>)}</span>
            ))}
          </div>
        </div>
        <About />
        <Skills />
        <Projects />
        <Education />
        <Certifications />
        <Achievements />
        <Resume />
        <Contact />
      </main>
      <Footer />
      <ScrollTop />
    </>
  );
}
