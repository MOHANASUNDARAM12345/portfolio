import React, { useEffect, useState } from "react";
import Header from "./Header";
import Home from "./Home";
import About from "./About";
import Skills from "./Skills";
import Education from "./Education";
import Achievements from "./Achievements";
import CollegeAchievements from "./CollegeAchievements";
import AssessmentCertificates from "./AssessmentCertificates";
import Services from "./Services";
import Projects from "./Projects";
import Resume from "./Resume";
import Contact from "./Contact";
import Footer from "./Footer";
import ScrollTop from "./ScrollTop";
import ScrollProgress from "./ScrollProgress";
import FloatingSocial from "./FloatingSocial";
import CursorGlow from "./CursorGlow";
import Loader from "./Loader";
import LiveClock from "./LiveClock";
import { playHover } from "./Sound";
import AOS from "aos";
import "aos/dist/aos.css";

function getInitialTheme() {
  try { return localStorage.getItem("theme") || document.documentElement.dataset.theme || "dark"; }
  catch (e) { return "dark"; }
}

function App() {
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch (e) {}
  }, [theme]);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  // Init AOS only after content renders (previously ran behind the loader).
  useEffect(() => {
    if (loading) return;
    AOS.init({ duration: 900, once: true, offset: 90, easing: "ease-in-out" });
    AOS.refresh();
  }, [loading]);

  useEffect(() => {
    let lastPlay = 0;
    const handleHover = (e) => {
      const now = Date.now();
      if (now - lastPlay < 200) return;
      const t = e.target;
      if (t.closest("button") || t.closest("a") || t.closest(".project-card") || t.closest(".service-box")) {
        lastPlay = now; playHover();
      }
    };
    document.addEventListener("mouseover", handleHover);
    return () => document.removeEventListener("mouseover", handleHover);
  }, []);

  if (loading) return <Loader />;

  return (
    <>
      <CursorGlow />
      <ScrollProgress />
      <FloatingSocial />
      <LiveClock />
      <Header theme={theme} onToggleTheme={() => setTheme(theme === "dark" ? "light" : "dark")} />
      <main>
        <Home />
        <About />
        <Skills />
        <Education />
        <Projects />
        <AssessmentCertificates />
        <Achievements />
        <CollegeAchievements />
        <Services />
        <Resume />
        <Contact />
      </main>
      <Footer />
      <ScrollTop />
    </>
  );
}
export default App;
