import React, { useEffect, useRef, useState } from "react";
import profile from "./images/myphoto.jpeg";
import { PROFILE } from "./data";
import { Typing } from "./fx";

const SOCIALS = [
  [PROFILE.socials.github, "bx bxl-github", "GitHub"],
  [PROFILE.socials.linkedin, "bx bxl-linkedin", "LinkedIn"],
  [PROFILE.socials.leetcode, "bx bx-code-alt", "LeetCode"],
  [PROFILE.socials.hackerrank, "bx bx-terminal", "HackerRank"],
  [PROFILE.socials.codechef, "bx bx-code", "CodeChef"],
  [`mailto:${PROFILE.email}`, "bx bx-envelope", "Email"],
];

const STATS = [
  { value: 7.69, decimals: 2, label: "B.Tech CGPA" },
  { value: 6, decimals: 0, label: "Projects Built" },
  { value: 7, decimals: 0, label: "Technical Certifications" },
  { value: 18, decimals: 0, label: "Credentials Archived" },
];

function Counter({ value, decimals }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setDisplay(value); return; }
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
  return <strong ref={ref}>{display.toFixed(decimals)}</strong>;
}

export default function Home() {
  return (
    <section id="home" className="hero">
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <span className="avail"><span className="dot" aria-hidden="true" /> Available for Internships</span>
            <p className="hero-eyebrow">Portfolio · Trichy, Tamil Nadu · 2026</p>
            <h1>
              <span className="line"><span>Mohana-</span></span>
              <span className="line"><span><span className="it">sundaram</span> V</span></span>
            </h1>
            <div className="hero-role">Software Developer — I build as a <span className="typed"><Typing words={PROFILE.roles} /></span></div>
            <p className="intro">{PROFILE.intro}</p>
            <div className="hero-cta">
              <a className="btn btn-primary" href="#projects"><i className="bx bx-folder-open" /> View Projects</a>
              <a className="btn btn-ghost" href="#contact"><i className="bx bx-send" /> Contact Me</a>
              <a className="btn btn-ghost" href={`${process.env.PUBLIC_URL}/Mohanasundaram_CV.pdf`} download="Mohanasundaram_CV.pdf">
                <i className="bx bx-download" /> Resume
              </a>
            </div>
            <div className="hero-sci">
              {SOCIALS.map(([href, cls, label]) => (
                <a key={label} href={href} target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noreferrer" aria-label={label} title={label}><i className={cls} />{label}</a>
              ))}
            </div>
          </div>
          <div className="hero-photo">
            <span className="block-o" aria-hidden="true" />
            <span className="block-v" aria-hidden="true" />
            <div className="frame">
              <img src={profile} alt="Mohanasundaram V" fetchpriority="high" width="360" height="450" />
            </div>
            <div className="hero-caption">
              <span>B.Tech · Information Technology</span>
              <strong>J.J. College of Engineering &amp; Technology, 2024–2028</strong>
            </div>
          </div>
        </div>
        <div className="hero-stats">
          {STATS.map((s) => (
            <div className="stat" key={s.label}><Counter {...s} /><span>{s.label}</span></div>
          ))}
        </div>
      </div>
    </section>
  );
}
