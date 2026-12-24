import React from "react";
import { SKILL_GROUPS } from "./data";
import { Reveal, SectionHead } from "./fx";

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="wrap">
        <SectionHead label="02 · Skills" title="My tech" accent="universe"
          sub="Technologies I use to transform ideas into working applications — grouped by how I actually use them." />
        <div className="skills-grid">
          {SKILL_GROUPS.map((g, i) => (
            <Reveal key={g.title} delay={i % 2 ? "reveal-d1" : ""}>
              <article className="skill-card">
                <div className="skill-head">
                  <span className="num">{g.num}</span>
                  <span aria-hidden="true" style={{ fontSize: 24, color: "var(--cyan)" }}><i className={g.icon} /></span>
                  <h3>{g.title}</h3>
                </div>
                <p className="skill-note">{g.note}</p>
                <div className="skill-tiles">
                  {g.skills.map((s) => (
                    <span className="tile" key={s.name}>
                      <i className={s.icon} aria-hidden="true" />{s.name}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
