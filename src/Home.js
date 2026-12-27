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
        <div className="hero-meta">
          <span>Portfolio — Vol. 2026</span>
          <span>Trichy, Tamil Nadu <b>11.02°N / 78.68°E</b></span>
          <span>B.Tech IT · 2024—2028</span>
        </div>

        <span className="avail"><span className="dot" aria-hidden="true" /> Available for Internships</span>

        <h1 className="hero-name" aria-label="MOHANASUNDARAM V">
          <span className="line" aria-hidden="true"><span>MOHANA<span style={{ color: "var(--accent)" }}>—</span></span></span>
          <span className="line" aria-hidden="true">
            <span>
              <img className="pill" src={profile} alt="" fetchpriority="high" width="360" height="200" />
              <span className="outline">SUNDARAM</span><span className="vmark">V</span>
            </span>
          </span>
        </h1>

        <div className="hero-sub">
          <div>
            <div className="hero-role">
              <span className="role-k">Role —</span><br />
              Software Developer<br />
              I build as a <span className="typed"><Typing words={PROFILE.roles} /></span>
            </div>
            <div className="hero-cta">
              <a className="btn btn-primary" href="#projects">View Projects <i className="bx bx-arrow-down-right" /></a>
              <a className="btn btn-ghost" href={`${process.env.PUBLIC_URL}/Mohanasundaram_CV.pdf`} download="Mohanasundaram_CV.pdf">
                Resume <i className="bx bx-download" />
              </a>
            </div>
          </div>

          <div>
            <p className="intro">{PROFILE.intro}</p>
            <div className="hero-sci">
              {SOCIALS.map(([href, cls, label]) => (
                <a key={label} href={href} target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noreferrer" aria-label={label} title={label}><i className={cls} />{label}</a>
              ))}
            </div>
          </div>

          <div className="hero-photo">
            <div className="frame">
              <img src={profile} alt="MOHANASUNDARAM V" width="360" height="340" />
            </div>
            <div className="hero-caption">
              <span>B.Tech · Information Technology</span>
              <strong>J.J. College of Engg. &amp; Technology</strong>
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
