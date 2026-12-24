import React, { useState } from "react";
import CertificateModal from "./CertificateModal";
import { HIGHLIGHT_ACHIEVEMENTS } from "./data";
import { Reveal, SectionHead } from "./fx";
import mepro from "./images/mepro-level10.jpg";
import python from "./images/python-iit-bombay.jpg";
import cprogramming from "./images/c-programming-iitb.jpg";
import java from "./images/java-programming-iitb.jpg";
import linux from "./images/linux-programming-iitb.jpg";
import efset from "./images/efset-english-b1.jpg";
import aicte from "./images/aicte-sla.jpg";
import html from "./images/html-iitb.jpg";
import css from "./images/css-iitb.jpg";
import techfest2025 from "./images/techfest2025.jpg";
import reach26 from "./images/reach26.jpg";
import class6 from "./images/class6.jpg";
import speech from "./images/speech.jpg";
import exhibition from "./images/exhibition.jpg";
import sports from "./images/sports.jpg";
import jrc from "./images/jrc.jpg";
import sslc from "./images/sslc.jpg";
import hsc from "./images/hsc.jpg";

// Verified gallery: technical certifications, college events, school achievements.
const CERTS = [
  { image: mepro, title: "Pearson MePro Level 10 Expert", details: "Issued by Pearson MePro · Level 10 (Expert) · 09 Mar 2025" },
  { image: python, title: "Python Programming — IIT Bombay", details: "Score 77.86% · 4 credits · 30 Dec 2024" },
  { image: cprogramming, title: "C Programming — IIT Bombay", details: "EduPyramids, SINE IIT Bombay · Score 90.00% · 24 May 2025" },
  { image: java, title: "Java Programming — IIT Bombay", details: "EduPyramids, SINE IIT Bombay · Score 87.50% · 17 Dec 2025" },
  { image: linux, title: "Linux Programming — IIT Bombay", details: "EduPyramids, SINE IIT Bombay · Score 71.11% · 17 Dec 2025" },
  { image: html, title: "HTML — IIT Bombay", details: "Score 90.00% · 1 credit · 25 Jun 2026" },
  { image: css, title: "CSS — IIT Bombay", details: "Score 95.00% · 2 credits · 25 Jun 2026" },
  { image: efset, title: "EF SET English Certificate", details: "Level B1 Intermediate · Score 50/100 · 04 Dec 2025" },
  { image: aicte, title: "AICTE Student Learning Assessment", details: "Overall rating: 5 Star · Self assessment · 03 Feb 2026" },
];
const COLLEGE = [
  { image: reach26, title: "REACH'26 — UI Odyssey", details: "Second Place · Team of 2 (with Mohamed Yaseen) · ₹11,600 cash prize" },
  { image: techfest2025, title: "Science Tech Fest 2025", details: "Tech Connect, Neon Trap and Prompt Verse — Certificates of Participation" },
];
const SCHOOL = [
  { image: class6, title: "Class VI Merit Certificate", achievement: "Second Rank", year: "2018" },
  { image: speech, title: "Speech & Writing Achievements", achievement: "Speech Competition — First Prize\nEnglish Speech — Second Prize\nEssay Writing — Third Prize", year: "2018 – 2020" },
  { image: exhibition, title: "Mini Exhibition Achievements", achievement: "Science — First Prize\nEnglish — First Prize\nSocial Science — Third Prize", year: "2019" },
  { image: sports, title: "Running Race", achievement: "First Prize", year: "2019" },
  { image: jrc, title: "Junior Red Cross Essay Competition", achievement: "Third Prize", year: "2017" },
  { image: sslc, title: "SSLC Public Examination Merit", achievement: "Third Rank", year: "2021 – 2022" },
  { image: hsc, title: "Class XII Merit Certificate", achievement: "Second Rank", year: "2023 – 2024" },
];

const TABS = [
  ["All", [...CERTS, ...COLLEGE, ...SCHOOL]],
  ["Certifications", CERTS],
  ["College", COLLEGE],
  ["School", SCHOOL],
];

export default function Achievements() {
  const [tab, setTab] = useState("All");
  const [preview, setPreview] = useState(null);
  const items = TABS.find(([n]) => n === tab)[1];
  return (
    <section id="achievements" className="achievements">
      <div className="wrap">
        <SectionHead label="05 · Achievements" title="Milestones I’m" accent="proud of"
          sub="Competitions, assessments and certifications that mark my journey — click any certificate to preview it." />
        <div className="highlight-grid">
          {HIGHLIGHT_ACHIEVEMENTS.map((a, i) => (
            <Reveal key={a.title} delay={i % 2 ? "reveal-d1" : ""}>
              <article className="highlight-card" style={{ height: "100%" }}>
                <div className="hicon"><i className={a.icon} /></div>
                <span className="htag">{a.tag}</span>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <h3 className="gallery-title">Certificates &amp; earlier achievements</h3>
          <div className="filters" role="group" aria-label="Filter achievements" style={{ marginTop: 18 }}>
            {TABS.map(([name]) => (
              <button key={name} className={tab === name ? "active" : ""} aria-pressed={tab === name}
                onClick={() => setTab(name)}>{name}</button>
            ))}
          </div>
        </Reveal>
        <div className="gallery-grid">
          {items.map((c) => (
            <Reveal key={c.title + (c.year || "")}>
              <button type="button" className="gallery-card" onClick={() => setPreview(c)}
                aria-label={`Preview ${c.title}`}>
                <img src={c.image} alt={c.title} loading="lazy" />
                <span className="gallery-meta" style={{ display: "block" }}>
                  <h3>{c.title}</h3>
                  <p>{c.details || c.achievement}</p>
                  {c.year && <span className="yr">{c.year}</span>}
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
      <CertificateModal item={preview} onClose={() => setPreview(null)} />
    </section>
  );
}
