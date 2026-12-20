import React, { useState } from "react";
import "./code.css";
import { playClick } from "./Sound";

// Exactly four projects, in the specified order.
// No repository/demo URLs exist for these projects, so none are linked.
const PROJECTS = [
  {
    icon: "bx bx-code-block",
    title: "Portfolio Website",
    cat: "React",
    tech: [
      { cls: "devicon-react-original colored", name: "React.js" },
      { cls: "devicon-html5-plain colored", name: "HTML" },
      { cls: "devicon-css3-plain colored", name: "CSS" },
      { cls: "devicon-javascript-plain colored", name: "JavaScript" },
    ],
    desc: "A personal portfolio website developed using React.js, HTML, CSS and JavaScript to showcase my profile, technical skills, education, projects, certifications and achievements.",
    details: "This very portfolio — built with React.js, HTML, CSS and JavaScript, presenting my profile, technical skills, education, projects, certifications and achievements in a responsive interface.",
  },
  {
    icon: "bx bx-group",
    title: "Student Management System",
    cat: "Java",
    tech: [
      { cls: "devicon-java-plain colored", name: "Java" },
      { cls: "bx bx-cube", name: "OOP" },
      { cls: "bx bx-folder", name: "File Handling" },
    ],
    desc: "A Java-based Student Management System developed as a team project through the college Training and Placement activities. It focuses on managing student records and implementing Java programming concepts.",
    details: "A team project developed through college Training and Placement activities, focused on managing student records using Java programming concepts including OOP and File Handling.",
  },
  {
    icon: "bx bx-building-house",
    title: "Hotel Booking and Property Management System",
    cat: "College Capstone Project",
    tech: [],
    desc: "A college capstone project focused on developing a Hotel Booking and Property Management System. The project aims to manage hotel properties and booking-related operations.",
    details: "A college capstone project aimed at managing hotel properties and booking-related operations, developed as part of my college capstone work.",
  },
  {
    icon: "bx bx-chip",
    title: "SIH26203 – Creating an Intelligent Device to Improve the Commutation Sector",
    cat: "Smart India Hackathon (SIH) Project",
    tech: [],
    status: "PDF Submitted | Result Awaited",
    desc: "A team-based project developed for the Smart India Hackathon under problem statement SIH26203. The project focuses on creating an intelligent device to improve the commutation sector.",
    details: "Team-based Smart India Hackathon project under problem statement SIH26203. The project PDF has been submitted through the SIH portal and the result is still awaited.",
  },
];
const FILTERS = ["All", ...new Set(PROJECTS.map((p) => p.cat))];

function Projects() {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState(null);
  const visible = PROJECTS.filter((p) => filter === "All" || p.cat === filter);
  return (
    <section id="projects" className="projects" data-aos="flip-left">
      <div className="portfolio-content">
        <h2>My Projects</h2>
        <p className="subtitle">A selection of my academic and team projects</p>
        <div className="project-filters" role="group" aria-label="Filter projects by category">
          {FILTERS.map((f) => (
            <button key={f} className={filter === f ? "active" : ""} aria-pressed={filter === f}
              onClick={() => { playClick(); setFilter(f); setOpen(null); }}>{f}</button>
          ))}
        </div>
        <div className="projects-grid">
          {visible.map((p) => (
            <article className="project-card" key={p.title}>
              <div className="project-icon"><i className={p.icon}></i></div>
              <span className="project-category">{p.cat}</span>
              <h3>{p.title}</h3>
              {p.tech.length > 0 && (
                <div className="tech-stack">
                  {p.tech.map((t) => <span key={t.name}><i className={t.cls}></i> {t.name}</span>)}
                </div>
              )}
              {p.status && <span className="project-status">{p.status}</span>}
              <p className="project-desc">{p.desc}</p>
              <div className="project-links">
                <button className="ghost" aria-expanded={open === p.title}
                  onClick={() => { playClick(); setOpen(open === p.title ? null : p.title); }}>
                  <i className={`bx ${open === p.title ? "bx-chevron-up" : "bx-chevron-down"}`}></i>
                  {open === p.title ? "Hide Details" : "View Details"}
                </button>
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
