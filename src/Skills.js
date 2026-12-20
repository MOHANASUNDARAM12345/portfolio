import React from "react";
import "./code.css";

const FRONTEND = [
  ["devicon-html5-plain colored", "HTML5"],
  ["devicon-css3-plain colored", "CSS3"],
  ["devicon-javascript-plain colored", "JavaScript"],
  ["devicon-react-original colored", "React.js"],
];

function Skills() {
  return (
    <section id="skills" className="skills-section" data-aos="fade-up">
      <div className="skills-inner">
        <h2>My Tech Universe</h2>
        <p className="subtitle">Technologies I use to transform ideas into applications.</p>

        <div className="tu-top">
          {/* 01 — Programming: featured Java centerpiece */}
          <article className="tu-card tu-java">
            <header className="tu-head">
              <span className="tu-num">01</span>
              <h3>Programming</h3>
            </header>
            <div className="tu-java-core" role="img" aria-label="Java">
              <span className="tu-orbit o1"></span>
              <span className="tu-orbit o2"></span>
              <span className="tu-orbit-dot d1"></span>
              <span className="tu-orbit-dot d2"></span>
              <i className="devicon-java-plain colored tu-java-logo"></i>
            </div>
            <p className="tu-java-name">JAVA</p>
            <p className="tu-java-sub">Programming Language</p>
          </article>

          {/* 02 — Frontend Development: interactive logo showcase */}
          <article className="tu-card tu-frontend">
            <header className="tu-head">
              <span className="tu-num">02</span>
              <h3>Frontend Development</h3>
            </header>
            <div className="tu-frontend-grid">
              {FRONTEND.map(([cls, name]) => (
                <div className="tu-tech-tile" key={name}>
                  <i className={`${cls} tu-tech-icon`}></i>
                  <span>{name}</span>
                </div>
              ))}
            </div>
            <p className="tu-note">Interfaces &amp; experiences for the web</p>
          </article>
        </div>

        {/* 03 — Backend & Database: connected architecture flow */}
        <article className="tu-card tu-backend">
          <header className="tu-head">
            <span className="tu-num">03</span>
            <h3>Backend &amp; Database</h3>
          </header>
          <div className="tu-flow" role="img" aria-label="Spring Boot connects to REST APIs, which connect to MySQL">
            <div className="tu-node">
              <span className="tu-node-icon"><i className="devicon-spring-original colored"></i></span>
              <strong>Spring Boot</strong>
              <small>Backend Framework</small>
            </div>
            <span className="tu-link" aria-hidden="true"><span className="tu-pulse"></span></span>
            <div className="tu-node">
              <span className="tu-node-icon tu-rest-icon"><i className="bx bx-transfer-alt"></i></span>
              <strong>REST APIs</strong>
              <small>Service Interface</small>
            </div>
            <span className="tu-link" aria-hidden="true"><span className="tu-pulse"></span></span>
            <div className="tu-node">
              <span className="tu-node-icon"><i className="devicon-mysql-plain colored"></i></span>
              <strong>MySQL</strong>
              <small>Database</small>
            </div>
          </div>
        </article>

        {/* 04 — Version Control & Collaboration: developer workflow visualization */}
        <article className="tu-card tu-git">
          <header className="tu-head">
            <span className="tu-num">04</span>
            <h3>Version Control &amp; Collaboration</h3>
          </header>
          <div className="tu-workflow" role="img"
            aria-label="Developer workflow: code in Git with branches and commits is pushed to a GitHub repository">
            <div className="tu-wf-node">
              <span className="tu-wf-logo"><i className="devicon-git-plain colored"></i></span>
              <strong>Git</strong>
              <small>Version Control</small>
            </div>

            <svg className="tu-wf-lines" viewBox="0 0 520 150" preserveAspectRatio="none" aria-hidden="true">
              <path className="tu-line tu-line-main" d="M10 95 L250 95 L510 95" />
              <path className="tu-line tu-line-branch" d="M150 95 C 220 95, 240 45, 320 42 L510 42" />
              <circle className="tu-commit c1" cx="90" cy="95" r="8" />
              <circle className="tu-commit c2" cx="180" cy="95" r="8" />
              <circle className="tu-commit c3" cx="300" cy="95" r="8" />
              <circle className="tu-commit c4" cx="380" cy="42" r="8" />
              <circle className="tu-commit c5" cx="460" cy="42" r="8" />
              <circle className="tu-travel" r="5">
                <animateMotion dur="4.5s" repeatCount="indefinite"
                  path="M10 95 L250 95 C 300 95 320 45 380 42 L510 42" />
              </circle>
            </svg>

            <div className="tu-wf-node">
              <span className="tu-wf-logo tu-wf-github"><i className="devicon-github-original"></i></span>
              <strong>GitHub</strong>
              <small>Repository Hosting</small>
            </div>
          </div>
          <div className="tu-wf-steps">
            <span><i className="bx bx-git-commit"></i> Commit</span>
            <i className="bx bx-right-arrow-alt tu-wf-arrow"></i>
            <span><i className="bx bx-git-branch"></i> Branch</span>
            <i className="bx bx-right-arrow-alt tu-wf-arrow"></i>
            <span><i className="bx bx-cloud-upload"></i> Push</span>
          </div>
        </article>
      </div>
    </section>
  );
}
export default Skills;
