import React from "react";
import { SKILL_GROUPS } from "./data";
import { Reveal, SectionHead } from "./fx";

export default function Skills() {
  return (
    <section id="skills" className="skills-sec band-dark">
      <div className="wrap">
        <SectionHead label="02 · Skills" title="Tools of my" accent="trade"
          sub="Technologies I use to turn ideas into working applications — grouped by how I actually use them." />
        <div className="skills-grid">
          {SKILL_GROUPS.map((g, i) => (
            <Reveal key={g.title} className={`sc${i + 1}`} delay={i % 2 ? "reveal-d1" : ""}>
              <article className="skill-card">
                <span className="snum">{g.num}</span>
                <div>
                  <h3>{g.title}</h3>
                  <p className="skill-note">{g.note}</p>
                </div>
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
