import React from "react";
import { PROFILE } from "./data";
import { Reveal, SectionHead } from "./fx";

export default function Resume() {
  const pdf = `${process.env.PUBLIC_URL}/Mohanasundaram_CV.pdf`;
  return (
    <section id="resume" className="resume-sec">
      <div className="wrap">
        <SectionHead label="06 · Resume" title="My qualifications," accent="at a glance"
          sub="Preview my CV right here, or download it for your records." />
        <div className="resume-grid">
          <Reveal>
            <div className="resume-card" style={{ height: "100%" }}>
              <div className="ricon"><i className="bx bx-file-blank" /></div>
              <h3>Mohanasundaram V — Curriculum Vitae</h3>
              <p>B.Tech Information Technology student and aspiring Full Stack Developer. My resume covers my education, technical skills, projects and certifications.</p>
              <div className="resume-meta">
                <span><i className="bx bx-file" />Mohanasundaram_CV.pdf</span>
                <span><i className="bx bx-graduation-cap" />B.Tech IT · CGPA {PROFILE.cgpa}</span>
                <span><i className="bx bx-briefcase" />Available for Internship</span>
              </div>
              <div className="resume-actions">
                <a className="btn btn-primary" href={pdf} download="Mohanasundaram_CV.pdf"><i className="bx bx-download" /> Download Resume</a>
                <a className="btn btn-ghost" href={pdf} target="_blank" rel="noreferrer"><i className="bx bx-show" /> View Resume</a>
              </div>
            </div>
          </Reveal>
          <Reveal delay="reveal-d1">
            <div className="resume-frame">
              <iframe src={pdf} title="Mohanasundaram V — Resume PDF preview" loading="lazy" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
