import React, { useState } from "react";
import "./code.css";
import CertificateModal from "./CertificateModal";
import mepro from "./images/mepro-level10.jpg";
import python from "./images/python-iit-bombay.jpg";
import cprogramming from "./images/c-programming-iitb.jpg";
import java from "./images/java-programming-iitb.jpg";
import linux from "./images/linux-programming-iitb.jpg";
import efset from "./images/efset-english-b1.jpg";
import aicte from "./images/aicte-sla.jpg";
import html from "./images/html-iitb.jpg";
import css from "./images/css-iitb.jpg";

// Fixed: HTML/CSS cards previously reused the Python image; correct files exist in src/images.
const CERTS = [
  { image: mepro, title: "Pearson MePro Level 10 Expert", details: ["Issued By: Pearson MePro", "Level: MePro Level 10 (Expert)", "Type: Assessment-Based Certification", "Issued: 09 Mar 2025"] },
  { image: python, title: "Python Programming", details: ["Issued By: IIT Bombay", "Score: 77.86%", "Credits: 4", "Issued: 30 Dec 2024"] },
  { image: cprogramming, title: "C Programming", details: ["Issued By: EduPyramids, SINE – IIT Bombay", "Score: 90.00%", "Credits: 2", "Issued: 24 May 2025"] },
  { image: java, title: "Java Programming", details: ["Issued By: EduPyramids, SINE – IIT Bombay", "Score: 87.50%", "Credits: 4", "Issued: 17 Dec 2025"] },
  { image: linux, title: "Linux Programming", details: ["Issued By: EduPyramids, SINE – IIT Bombay", "Score: 71.11%", "Credits: 2", "Issued: 17 Dec 2025"] },
  { image: efset, title: "EF SET English Certificate", details: ["Issued By: EF SET", "Level: B1 Intermediate", "Overall Score: 50/100", "Issued: 04 Dec 2025"] },
  { image: aicte, title: "Student Learning Assessment", details: ["Issued By: AICTE", "Overall Rating: 5 Star", "Type: Self Assessment", "Issued: 03 Feb 2026"] },
  { image: html, title: "HTML", details: ["Issued By: IIT Bombay", "Score: 90.00%", "Credits: 1", "Issued: 25 Jun 2026"] },
  { image: css, title: "CSS", details: ["Issued By: IIT Bombay", "Score: 95.00%", "Credits: 2", "Issued: 25 Jun 2026"] },
];
function AssessmentCertificates() {
  const [preview, setPreview] = useState(null);
  return (
    <section id="certificates" className="certificates" data-aos="zoom-in-up">
      <div className="achievements-content">
        <h2>Technical Certifications</h2>
        <p className="subtitle">Certifications earned through online assessments, examinations and skill evaluations. Click any certificate to preview it.</p>
        <div className="achievement-grid">
          {CERTS.map((c) => (
            <article className="achievement-card" key={c.title}>
              <img src={c.image} alt={c.title} className="achievement-img" loading="lazy"
                onClick={() => setPreview({ ...c, details: c.details.join(" · ") })} />
              <h3>{c.title}</h3>
              <ul>{c.details.map((d) => <li key={d}>{d}</li>)}</ul>
              <span className="preview-hint"><i className="bx bx-zoom-in"></i> Click image to preview</span>
            </article>
          ))}
        </div>
      </div>
      <CertificateModal item={preview} onClose={() => setPreview(null)} />
    </section>
  );
}
export default AssessmentCertificates;
