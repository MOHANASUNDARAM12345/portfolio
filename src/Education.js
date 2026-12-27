import React from "react";
import { EDUCATION } from "./data";
import { Reveal, SectionHead } from "./fx";

export default function Education() {
  return (
    <section id="education" className="education">
      <div className="wrap">
        <SectionHead label="04 · Education" title="My academic" accent="journey"
          sub="From school classrooms in Manapparai to engineering at J.J. College — and the goal of becoming a professional software developer." />
        <div className="timeline">
          {EDUCATION.map((e, i) => (
            <Reveal key={e.qual} delay={i % 2 ? "reveal-d1" : ""}>
              <article className={`tl-item ${e.cls === "studying" ? "current" : ""}`}>
                <span className="tl-period">{e.period}</span>
                <h3>{e.qual}</h3>
                <p className="tl-inst">{e.inst}</p>
                <p>{e.detail}</p>
                <span className={`badge ${e.cls}`}>{e.status}</span>
              </article>
            </Reveal>
          ))}
          <Reveal delay="reveal-d1">
            <article className="tl-item">
              <span className="tl-period">Career Goal</span>
              <h3>Aspiring Software Developer</h3>
              <p className="tl-inst">Full-Stack · Java · Python · Web Development</p>
              <p>Building real projects, earning certifications and preparing for internship opportunities in software development.</p>
              <span className="badge completed">In Progress</span>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
