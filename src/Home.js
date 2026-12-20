import React, { useEffect, useRef, useState } from "react";
import "./code.css";
import profile from "./images/myphoto.jpg";
import Weather from "./Weather";
import TypingAnimation from "./TypingAnimation";
import { ResumeDownloadModal } from "./resumeDownload";
import { playClick } from "./Sound";

const SOCIALS = [
  ["https://leetcode.com/u/MOHANASUNDARAM-V/", "bx bx-code-alt", "LeetCode"],
  ["https://github.com/MOHANASUNDARAM12345", "bx bxl-github", "GitHub"],
  ["https://www.linkedin.com/in/mohanasundaram-v-237846356", "bx bxl-linkedin", "LinkedIn"],
  ["https://www.hackerrank.com/profile/sundaramm838", "bx bx-terminal", "HackerRank"],
  ["https://www.codechef.com/users/soon_willow_28", "bx bx-code", "CodeChef"],
  ["https://www.udemy.com/user/mohanasundaram-v-11/", "bx bx-book", "Udemy"],
  ["https://www.coursera.org/", "bx bx-certification", "Coursera"],
  ["mailto:sundaramm838@gmail.com", "bx bx-envelope", "Email"],
];

// Animated counters using only verified facts from this portfolio.
const STATS = [
  { value: 7.61, decimals: 2, suffix: "", label: "B.Tech CGPA" },
  { value: 4, decimals: 0, suffix: "", label: "Projects Built" },
  { value: 9, decimals: 0, suffix: "", label: "Technical Certifications" },
  { value: 7, decimals: 0, suffix: "", label: "School Achievements" },
];
function Counter({ value, decimals, suffix }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    let raf;
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; obs.disconnect();
      const start = performance.now();
      const tick = (t) => {
        const p = Math.min((t - start) / 1400, 1);
        setDisplay(value * (1 - Math.pow(1 - p, 3)));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    obs.observe(el);
    return () => { obs.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
  return <strong ref={ref}>{display.toFixed(decimals)}{suffix}</strong>;
}

function Home() {
  const [showPopup, setShowPopup] = useState(false);
  return (
    <section id="home" className="home" data-aos="fade-up">
      <div className="home-content">
        <span className="home-badge"><span className="dot"></span> Available for Internship Opportunities</span>
        <h1>Hi, I'm <span>MOHANASUNDARAM V</span></h1>
        <h3>Software Developer | Full Stack Developer</h3>
        <h3 aria-label="Roles">I'm a <TypingAnimation /></h3>
        <p>I am an Information Technology student with a passion for Web Development.
           I have knowledge in Java, Python, HTML, CSS, JavaScript, React and MySQL.
           I enjoy learning new technologies and building innovative projects.</p>
        <div className="home-cta">
          <button className="cv-btn" onClick={() => { playClick(); setShowPopup(true); }}>
            <i className="bx bx-download"></i><span>Download Resume</span>
          </button>
          <a className="cv-btn secondary" href="#projects" onClick={() => playClick()}>
            <i className="bx bx-folder-open"></i><span>View Projects</span>
          </a>
        </div>
        <div className="home-sci">
          {SOCIALS.map(([href, cls, label]) => (
            <a key={label} href={href} target={href.startsWith("mailto") ? undefined : "_blank"} rel="noreferrer" aria-label={label} title={label}><i className={cls}></i></a>
          ))}
        </div>
        <div className="hero-stats">
          {STATS.map((s) => (
            <div className="stat" key={s.label}><Counter {...s} /><span>{s.label}</span></div>
          ))}
        </div>
      </div>
      <div className="home-image">
        <img src={profile} alt="Mohanasundaram V" fetchpriority="high" />
      </div>
      <Weather />
      <ResumeDownloadModal open={showPopup} onClose={() => setShowPopup(false)} />
    </section>
  );
}
export default Home;
