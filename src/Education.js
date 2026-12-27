import React from "react";
import college from "./images/college.jpg";
import { PROFILE, EDUCATION } from "./data";
import { Reveal, SectionHead } from "./fx";

// HSC / SSLC entries — the B.Tech entry is featured separately above.
const EARLIER = EDUCATION.slice(1);

export default function Education() {
  return (
    <section id="education" className="education band-dark">
      <div className="wrap">
        <SectionHead label="04 · Education" title="My academic" accent="journey"
          sub="From school classrooms in Manapparai to engineering at J.J. College — and the goal of becoming a professional software developer." />

        <div className="edu-grid">
          <Reveal>
            <figure className="edu-photo">
              <span className="edu-frame-outer" aria-hidden="true" />
              <span className="edu-olive-block" aria-hidden="true" />
              <div className="edu-imgwrap">
                <img
                  src={college}
                  alt="J.J. College of Engineering and Technology campus entrance, Trichy"
                  width="760"
                  height="950"
                  loading="lazy"
                />
                <span className="edu-chip">2024 — 2028</span>
              </div>
              <span className="edu-float-label"><i aria-hidden="true" />My Academic Journey</span>
              <figcaption>
                <strong>J.J. College of Engineering &amp; Technology</strong>
                <span>Trichy, Tamil Nadu</span>
              </figcaption>
            </figure>
          </Reveal>

          <div className="edu-info">
            <Reveal>
              <div className="edu-feature">
                <p className="edu-name">MOHANASUNDARAM V</p>
                <h3>B.Tech <span>– Information Technology</span></h3>
                <p className="edu-inst">J.J. College of Engineering and Technology, Trichy</p>
                <div className="edu-facts">
                  <div><span>Period</span><strong>2024 – 2028</strong></div>
                  <div><span>Current CGPA</span><strong className="edu-cgpa">7.69</strong></div>
                </div>
                <span className="badge studying">Pursuing</span>
              </div>
            </Reveal>

            <div className="edu-ledger">
              {EARLIER.map((e, i) => (
                <Reveal key={e.qual} delay={i % 2 ? "reveal-d1" : ""}>
                  <article className="edu-row">
                    <span className="edu-period">{e.period}</span>
                    <div>
                      <h4>{e.qual}</h4>
                      <p className="edu-row-inst">{e.inst}</p>
                    </div>
                    <p className="edu-row-detail">{e.detail}</p>
                    <span className={`badge ${e.cls}`}>{e.status}</span>
                  </article>
                </Reveal>
              ))}
              <Reveal delay="reveal-d1">
                <article className="edu-row">
                  <span className="edu-period">Career Goal</span>
                  <div>
                    <h4>Aspiring Software Developer</h4>
                    <p className="edu-row-inst">Full-Stack · Java · Python · Web Development</p>
                  </div>
                  <p className="edu-row-detail">Building real projects, earning certifications and preparing for internship opportunities in software development.</p>
                  <span className="badge completed">In Progress</span>
                </article>
              </Reveal>
            </div>
            <p className="edu-foot">CGPA {PROFILE.cgpa} · B.Tech Information Technology · J.J. College of Engineering and Technology</p>
          </div>
        </div>
      </div>
    </section>
  );
}
