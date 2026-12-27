import React, { useState } from "react";
import CertificateModal from "./CertificateModal";
import { Reveal, SectionHead } from "./fx";
import python from "./images/python-iit-bombay.jpg";
import cprogramming from "./images/c-programming-iitb.jpg";
import java from "./images/java-programming-iitb.jpg";
import linux from "./images/linux-programming-iitb.jpg";
import html from "./images/html-iitb.jpg";
import css from "./images/css-iitb.jpg";
import aicte from "./images/aicte-sla.jpg";
import mepro from "./images/mepro-level10.jpg";
import reach26 from "./images/reach26.jpg";
import techfest2025 from "./images/techfest2025.jpg";
import class6 from "./images/class6.jpg";
import speech from "./images/speech.jpg";
import exhibition from "./images/exhibition.jpg";
import sports from "./images/sports.jpg";
import jrc from "./images/jrc.jpg";
import sslc from "./images/sslc.jpg";
import hsc from "./images/hsc.jpg";

// Credential archive — every entry verified against its certificate image.
// No webinar, workshop or bootcamp certificates exist in this project, so
// those categories are intentionally omitted rather than invented.
const CATEGORIES = [
  {
    id: "technical", name: "Technical Certifications",
    desc: "Programming and technical training certificates with scored assessments from IIT Bombay's Spoken Tutorial programme, plus national learning assessments.",
    items: [
      { image: python, title: "Python 3.4.3 Training", issuer: "Spoken Tutorial, IIT Bombay", detail: "Score 77.86% · 4 credits", date: "30 Dec 2024" },
      { image: cprogramming, title: "C Training", issuer: "EduPyramids, SINE IIT Bombay", detail: "Score 90.00% · 2 credits", date: "24 May 2025" },
      { image: java, title: "Java Training", issuer: "EduPyramids, SINE IIT Bombay", detail: "Score 87.50% · 4 credits", date: "17 Dec 2025" },
      { image: linux, title: "Linux Training", issuer: "EduPyramids, SINE IIT Bombay", detail: "Score 71.11% · 2 credits", date: "17 Dec 2025" },
      { image: html, title: "HTML Training", issuer: "EduPyramids, SINE IIT Bombay", detail: "Score 90.00% · 1 credit", date: "25 Jun 2026" },
      { image: css, title: "CSS Training", issuer: "EduPyramids, SINE IIT Bombay", detail: "Score 95.00% · 2 credits", date: "25 Jun 2026" },
      { image: aicte, title: "AICTE Student Learning Assessment", issuer: "AICTE, New Delhi", detail: "Overall rating 5 stars — OOP & Programming and Data Structures", date: "03 Feb 2026" },
    ],
  },
  {
    id: "competitions", name: "Competitions & Hackathons",
    desc: "Technical competitions and tech-fest events — ranked finishes kept separate from ordinary participation certificates.",
    items: [
      { image: reach26, title: "UI Odyssey — REACH'26", issuer: "CSEA, College of Engineering Guindy (Anna University) & JJCET", detail: "Second Place · Team of two with Mohamed Yaseen", date: "05–06 Feb 2026" },
      { image: techfest2025, title: "Science TechFest 2025", issuer: "Dhanalakshmi Srinivasan University", detail: "Certificates of participation — Tech Connect, Neon Trap and Prompt Verse technical events", date: "10–11 Oct 2025" },
    ],
  },
  {
    id: "courses", name: "Courses & Learning Programs",
    desc: "Structured online learning programmes completed outside the college curriculum.",
    items: [
      { image: mepro, title: "Pearson MePro — Level 10 Expert", issuer: "Pearson MePro", detail: "Completion certificate · Expert level proficiency programme", date: "09 Mar 2025" },
    ],
  },
  {
    id: "memberships", name: "Memberships & Professional Recognition",
    desc: "Professional memberships and verified professional recognition.",
    items: [
      { image: null, icon: "bx bx-badge-check", title: "IAENG Member", issuer: "International Association of Engineers", detail: "Member of the International Association of Engineers (IAENG).", date: "Professional membership" },
    ],
  },
  {
    id: "school", name: "Other Achievements — School",
    desc: "Merit and prize certificates from Infant Jesus Hr. Sec. School and St. Antony's Hr. Sec. School, Manapparai — the foundation years before engineering.",
    items: [
      { image: class6, title: "Class VI Merit Certificate", issuer: "Infant Jesus Hr. Sec. School, Maravanur", detail: "Second Rank in VI Standard at the annual examination", date: "April 2018" },
      { image: speech, title: "Speech & Writing Prizes", issuer: "Infant Jesus Hr. Sec. School, Maravanur", detail: "Speech — First Prize · English Speech — Second Prize · Essay Writing — Third Prize", date: "2018 – 2020" },
      { image: exhibition, title: "Mini Exhibition Prizes", issuer: "Infant Jesus Hr. Sec. School, Maravanur", detail: "Science — First Prize · English — First Prize · Social Science — Third Prize", date: "19 Oct 2019" },
      { image: sports, title: "Running Race — Sports Performance", issuer: "Infant Jesus Hr. Sec. School, Maravanur", detail: "First Prize", date: "21 Aug 2019" },
      { image: jrc, title: "Junior Red Cross Essay Competition", issuer: "Dept. of School Education — JRC, Tiruchirappalli", detail: "Third Place · Certificate of Merit", date: "15 Jul 2017" },
      { image: sslc, title: "SSLC Public Examination Merit", issuer: "Infant Jesus Hr. Sec. School, Maravanur", detail: "Third Rank · 413 / 500 marks", date: "2021 – 2022" },
      { image: hsc, title: "Class XII Merit Certificate", issuer: "St. Antony's Hr. Sec. School, Manjampatty", detail: "Second Rank in Std XII-A", date: "2023 – 2024" },
    ],
  },
];

const TOTAL = CATEGORIES.reduce((n, c) => n + c.items.length, 0);

function CertCard({ item, onView }) {
  const clickable = Boolean(item.image);
  return (
    <button type="button" className="cert-card" onClick={() => clickable && onView(item)}
      aria-label={clickable ? `View certificate: ${item.title}` : `${item.title} — professional membership`}
      style={clickable ? undefined : { cursor: "default" }}>
      {item.image
        ? <span className="thumb"><img src={item.image} alt={item.title} loading="lazy" /></span>
        : <span className="noimg"><i className={item.icon} aria-hidden="true" /><span>Professional Membership</span></span>}
      <span className="cert-meta">
        <span className="cert-issuer">{item.issuer}</span>
        <h4>{item.title}</h4>
        <span className="cdetail">{item.detail}</span>
        <span className="cdate">{item.date}</span>
        {clickable && <span className="cert-view"><i className="bx bx-show" /> View Certificate</span>}
      </span>
    </button>
  );
}

export default function Certifications() {
  const [active, setActive] = useState("all");
  const [preview, setPreview] = useState(null);
  const activeCat = CATEGORIES.find((c) => c.id === active);
  const groups = active === "all" ? CATEGORIES : [activeCat];

  return (
    <section id="certifications" className="certs-sec band-dark">
      <div className="wrap">
        <SectionHead label="05 · Certifications & Learning" title="Certifications &" accent="Learning"
          sub="A digital credential archive — every certificate classified by what it actually is. Select a category to browse each group." />
        <Reveal>
          <div className="cert-tabs" role="group" aria-label="Filter certificates by category">
            <button className={active === "all" ? "active" : ""} aria-pressed={active === "all"} onClick={() => setActive("all")}>
              All Credentials <span className="count">{TOTAL}</span>
            </button>
            {CATEGORIES.map((c) => (
              <button key={c.id} className={active === c.id ? "active" : ""} aria-pressed={active === c.id} onClick={() => setActive(c.id)}>
                {c.name} <span className="count">{c.items.length}</span>
              </button>
            ))}
          </div>
          <p className="cert-cat-desc">
            {active === "all"
              ? ` ${TOTAL} credentials across ${CATEGORIES.length} categories, grouped below by type.`
              : activeCat.desc}
          </p>
        </Reveal>

        {groups.map((cat) => (
          <div key={cat.id}>
            <Reveal>
              <div className="cert-group-title">
                <h3>{cat.name}</h3>
                <span className="gcount">{cat.items.length} {cat.items.length === 1 ? "credential" : "credentials"}</span>
              </div>
            </Reveal>
            <div className="cert-grid">
              {cat.items.map((item, i) => (
                <Reveal key={item.title} delay={i % 3 === 1 ? "reveal-d1" : i % 3 === 2 ? "reveal-d2" : ""}>
                  <CertCard item={item} onView={setPreview} />
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>
      <CertificateModal item={preview} onClose={() => setPreview(null)} />
    </section>
  );
}
