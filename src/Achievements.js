import React from "react";
import { Reveal, SectionHead } from "./fx";

const ROWS = [
  {
    when: "Feb 2026", tag: "Competition", featured: true,
    title: "Second Place — <em>UI Odyssey, REACH'26</em>",
    text: "Won second place at UI Odyssey during REACH'26, the technical fest hosted at J.J. College of Engineering and Technology — team of two, with Mohamed Yaseen.",
  },
  {
    when: "Feb 2026", tag: "Assessment",
    title: "AICTE 5-Star — <em>OOP &amp; PDS</em>",
    text: "Earned the maximum 5-star overall rating in the AICTE Student Learning Assessment, with 5 stars in both Object-Oriented Programming and Programming and Data Structures.",
  },
  {
    when: "2025 – 26", tag: "Hackathon",
    title: "Bharat Builds Tour — <em>Environmental Hacks 02</em>",
    text: "Participated in the Environmental Hacks Event 02 as part of the Bharat Builds Tour hackathon.",
  },
  {
    when: "2025 – 26", tag: "Smart India Hackathon",
    title: "SIH26203 — <em>Solution Submitted</em>",
    text: "Team entry for Smart India Hackathon problem statement SIH26203, an intelligent device for the commutation sector. Solution PDF submitted via the SIH portal; result awaited.",
  },
  {
    when: "Member", tag: "Professional",
    title: "IAENG — <em>International Association of Engineers</em>",
    text: "Member of the International Association of Engineers (IAENG), a professional body for engineers and technologists.",
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="achievements">
      <div className="wrap">
        <SectionHead label="06 · Achievements" title="Milestones I'm" accent="proud of"
          sub="Competitions, national assessments and professional recognition — kept separate from the certificate archive above." />
        <div className="ach-rows">
          {ROWS.map((r, i) => (
            <Reveal key={r.title} delay={i % 2 ? "reveal-d1" : ""}>
              <article className={`ach-row${r.featured ? " featured" : ""}`}>
                <span className="ach-when">{r.when}</span>
                <div>
                  <h3 dangerouslySetInnerHTML={{ __html: r.title }} />
                  <p>{r.text}</p>
                </div>
                <span className="ach-tag">{r.tag}</span>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
