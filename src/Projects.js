import React, { useState } from "react";
import "./code.css";
import { playClick } from "./Sound";

// Real projects only — no invented repositories or demo URLs existed in the original project.
const PROJECTS = [
  { icon: "bx-bus", title: "Bus Reservation System", cat: "Java", tech: [
      { cls: "devicon-java-plain colored", name: "Java" }, { cls: "bx bx-cube", name: "OOP" }],
    desc: "Console-based application developed using Java and Object-Oriented Programming concepts for bus booking and reservation.",
    details: "Built with Java and OOP concepts: seat booking and reservation flow for a bus reservation system, implemented as a console application." },
  { icon: "bx-user", title: "Student Management System", cat: "Java", tech: [
      { cls: "devicon-java-plain colored", name: "Java" }, { cls: "bx bx-folder", name: "File Handling" }],
    desc: "Java application to manage student records using File Handling, Exception Handling and OOP concepts.",
    details: "Manages student records using File Handling for persistence, Exception Handling for safe input, and OOP concepts for the core design." },
  { icon: "bx-code-block", title: "Portfolio Website", cat: "React", tech: [
      { cls: "devicon-react-original colored", name: "React" }, { cls: "devicon-html5-plain colored", name: "HTML" },
      { cls: "devicon-css3-plain colored", name: "CSS" }, { cls: "devicon-javascript-plain colored", name: "JavaScript" }],
    desc: "Responsive portfolio website developed using React.js with a modern user interface and responsive design.",
    details: "This very portfolio — a responsive React.js website with sections for education, skills, projects, certifications and achievements, plus contact and resume download." },
  { icon: "bx-book-content", title: "Contact Manager", cat: "React", tech: [
      { cls: "devicon-react-original colored", name: "React" }, { cls: "bx bx-data", name: "CRUD" }],
    desc: "Contact management application with Add, Edit, Delete and Search features using React.js.",
    details: "Full CRUD contact manager in React.js: add, edit, delete and search contacts from a single-page interface." },
];
const FILTERS = ["All", "Java", "React"];

function Projects() {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState(null);
  const visible = PROJECTS.filter((p) => filter === "All" || p.cat === filter);
  return (
    <section id="projects" className="projects" data-aos="flip-left">
      <div className="portfolio-content">
        <h2>My Projects</h2>
        <p className="subtitle">Some of the projects I have developed using Java, HTML, CSS and MySQL.</p>
        <div className="project-filters" role="group" aria-label="Filter projects by technology">
          {FILTERS.map((f) => (
            <button key={f} className={filter === f ? "active" : ""} aria-pressed={filter === f}
              onClick={() => { playClick(); setFilter(f); setOpen(null); }}>{f}</button>
          ))}
        </div>
        <div className="projects-grid">
          {visible.map((p) => (
            <article className="project-card" key={p.title}>
              <div className="project-icon"><i className={`bx ${p.icon}`}></i></div>
              <h3>{p.title}</h3>
              <div className="tech-stack">
                {p.tech.map((t) => <span key={t.name}><i className={t.cls}></i> {t.name}</span>)}
              </div>
              <p>{p.desc}</p>
              <div className="project-links">
                <button className="ghost" aria-expanded={open === p.title}
                  onClick={() => { playClick(); setOpen(open === p.title ? null : p.title); }}>
                  <i className={`bx ${open === p.title ? "bx-chevron-up" : "bx-chevron-down"}`}></i>
                  {open === p.title ? "Hide Details" : "View Details"}
                </button>
                <a href="https://github.com/MOHANASUNDARAM12345" target="_blank" rel="noreferrer" onClick={() => playClick()}>
                  <i className="bx bxl-github"></i> GitHub Profile
                </a>
              </div>
              {open === p.title && <div className="project-details">{p.details}</div>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export default Projects;
