import React, { useState } from "react";
import "./code.css";
import { ResumeDownloadModal } from "./resumeDownload";
import { playClick } from "./Sound";

function Resume() {
  const [showPopup, setShowPopup] = useState(false);
  const pdf = `${process.env.PUBLIC_URL}/Mohanasundaram_CV.pdf`;
  return (
    <section id="resume" className="resume-section" data-aos="fade-up">
      <div className="resume-inner">
        <h2>Resume</h2>
        <p className="subtitle">My qualifications, skills and projects at a glance</p>
        <div className="resume-card">
          <div className="resume-icon"><i className="bx bx-file-blank"></i></div>
          <h3>Mohanasundaram V — Curriculum Vitae</h3>
          <p>B.Tech Information Technology student and aspiring Full Stack Developer.
             Download or view my resume to learn more about my education, technical skills and projects.</p>
          <div className="resume-meta">
            <span><i className="bx bx-file"></i> Mohanasundaram_CV.pdf</span>
            <span><i className="bx bx-graduation-cap"></i> B.Tech IT</span>
            <span><i className="bx bx-briefcase"></i> Available for Internship</span>
          </div>
          <div className="resume-actions">
            <button className="cv-btn" onClick={() => { playClick(); setShowPopup(true); }}>
              <i className="bx bx-download"></i><span>Download Resume</span>
            </button>
            <a className="btn view-btn" href={pdf} target="_blank" rel="noreferrer" onClick={() => playClick()}>
              <i className="bx bx-show"></i> View Resume
            </a>
          </div>
        </div>
      </div>
      <ResumeDownloadModal open={showPopup} onClose={() => setShowPopup(false)} />
    </section>
  );
}
export default Resume;
