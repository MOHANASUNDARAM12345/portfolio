import React, { useState } from "react";
import { PROJECTS } from "./data";
import { Reveal, SectionHead } from "./fx";

const FILTERS = ["All", ...new Set(PROJECTS.map((p) => p.category))];

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const visible = PROJECTS.filter((p) => filter === "All" || p.category === filter);
  return (
    <section id="projects" className="projects">
      <div className="wrap">
        <SectionHead label="03 · Projects" title="Selected" accent="work"
          sub="Real projects from my coursework, hackathons and personal learning — each one taught me something new." />
        <Reveal>
          <div className="filters" role="group" aria-label="Filter projects by category">
            {FILTERS.map((f) => (
              <button key={f} className={filter === f ? "active" : ""} aria-pressed={filter === f}
                onClick={() => setFilter(f)}>{f}</button>
            ))}
          </div>
        </Reveal>
        <div className="projects-grid">
          {visible.map((p, i) => (
            <Reveal key={p.title} delay={i % 2 ? "reveal-d1" : ""} style={p.featured && filter === "All" ? { gridColumn: "1 / -1" } : undefined}>
              <article className={`project-card ${p.featured ? "featured" : ""}`}>
                <div className="project-visual" style={{ background: p.plate }} aria-hidden="true">
                  <span className="project-cat">{p.category}</span>
                  <span className="pnum">{String(PROJECTS.indexOf(p) + 1).padStart(2, "0")}</span>
                  <span className="picon"><i className={p.icon} /></span>
                  {p.status && <span className="project-status">{p.status}</span>}
                </div>
                <div className="project-body">
                  <h3>{p.title}</h3>
                  <p className="project-problem">The problem — {p.problem}</p>
                  <p>{p.desc}</p>
                  <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
                  <div className="tech-stack">
                    {p.tech.map((t) => <span key={t}>{t}</span>)}
                  </div>
                  {(p.github || p.demo) && (
                    <div className="project-links">
                      {p.demo && <a className="link-demo" href={p.demo} target="_blank" rel="noreferrer"><i className="bx bx-link-external" /> Live Demo</a>}
                      {p.github && <a className="link-gh" href={p.github} target="_blank" rel="noreferrer"><i className="bx bxl-github" /> GitHub</a>}
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
