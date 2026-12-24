import React from "react";
import college from "./images/college.jpg";
import { PROFILE } from "./data";
import { Reveal, SectionHead } from "./fx";

const FACTS = [
  ["bx bx-graduation-cap", "B.Tech Information Technology at J.J. College of Engineering and Technology, Trichy (2024–2028)."],
  ["bx bx-code-alt", "Full-stack development with Java, Spring Boot, React.js and MySQL / PostgreSQL."],
  ["bx bx-shield-quarter", "Growing interest in cybersecurity alongside software development."],
  ["bx bx-target-lock", "Career goal: become a professional software developer through projects, internships and continuous learning."],
];

export default function About() {
  return (
    <section id="about" className="about">
      <div className="wrap">
        <SectionHead label="01 · About" title="A developer in" accent="the making" />
        <div className="about-grid">
          <Reveal>
            <figure className="about-img" style={{ margin: 0 }}>
              <img src={college} alt="J.J. College of Engineering and Technology campus" loading="lazy" />
              <figcaption>
                <strong>J.J. College of Engineering and Technology</strong>
                <span>B.Tech Information Technology · 2024 — 2028 · CGPA {PROFILE.cgpa}</span>
              </figcaption>
            </figure>
          </Reveal>
          <div className="about-copy">
            <Reveal>
              <p>Hello! I’m <strong>Mohanasundaram V</strong>, a B.Tech Information Technology student with a strong interest in software development, full-stack development and cybersecurity.</p>
              <p>I enjoy building responsive, user-friendly web applications and continuously improving my programming skills through projects and hands-on learning — from Java systems and Spring Boot backends to React interfaces and database-driven applications.</p>
              <p>My learning journey so far includes a hotel booking &amp; property management capstone, a Smart India Hackathon entry, technical certifications from IIT Bombay and AICTE, and a second-place finish at REACH’26. Every project teaches me something new about building useful software.</p>
            </Reveal>
            <div className="facts">
              {FACTS.map(([cls, text], i) => (
                <Reveal key={text} delay={i % 2 ? "reveal-d1" : ""}>
                  <div className="fact"><i className={cls} /><span>{text}</span></div>
                </Reveal>
              ))}
            </div>
            <Reveal delay="reveal-d2">
              <div className="interests" aria-label="Areas of interest">
                <span>Full-Stack Development</span><span>Java &amp; Spring Boot</span><span>React.js</span>
                <span>Cybersecurity</span><span>Databases</span><span>Problem Solving</span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
