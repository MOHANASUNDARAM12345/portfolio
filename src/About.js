import React from "react";
import college from "./images/college.jpg";
import { PROFILE } from "./data";
import { Reveal, SectionHead } from "./fx";

const FACTS = [
  ["01", "B.Tech Information Technology at J.J. College of Engineering and Technology, Trichy (2024–2028), current CGPA 7.69."],
  ["02", "Full-stack development with Java, Spring Boot, React.js and MySQL / PostgreSQL."],
  ["03", "Growing interest in AI-powered tools and cybersecurity alongside software development."],
  ["04", "Career goal: become a professional software developer through projects, internships and continuous learning."],
];

export default function About() {
  return (
    <section id="about" className="about-sec">
      <div className="wrap">
        <SectionHead label="01 · About" title="A developer in" accent="the making" />
        <div className="about-grid">
          <Reveal>
            <figure className="about-img">
              <img src={college} alt="J.J. College of Engineering and Technology campus" loading="lazy" />
              <figcaption>
                <strong>J.J. College of Engineering and Technology</strong>
                <span>B.Tech IT · 2024 — 2028 · CGPA {PROFILE.cgpa}</span>
              </figcaption>
            </figure>
          </Reveal>
          <div className="about-copy">
            <Reveal>
              <p className="lead">Hello — I’m <em>Mohanasundaram V</em>, an Information Technology student who learns by building.</p>
              <p>I enjoy building responsive, user-friendly web applications and continuously improving my programming skills through projects and hands-on learning — from Java systems and Spring Boot backends to React interfaces and database-driven applications.</p>
              <p>My learning journey so far includes a hotel booking &amp; property management capstone, a Smart India Hackathon entry, technical certifications from IIT Bombay and AICTE, and a second-place finish at REACH’26. Every project teaches me something new about building useful software.</p>
            </Reveal>
            <div className="facts">
              {FACTS.map(([num, text]) => (
                <Reveal key={num}>
                  <div className="fact"><span className="fnum">{num}</span><p>{text}</p></div>
                </Reveal>
              ))}
            </div>
            <Reveal delay="reveal-d1">
              <div className="interests" aria-label="Areas of interest">
                <span>Full-Stack Development</span><span>Java &amp; Spring Boot</span><span>React.js</span>
                <span>AI &amp; Technology</span><span>Cybersecurity</span><span>Databases</span><span>Problem Solving</span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
