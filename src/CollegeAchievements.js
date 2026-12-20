import React, { useState } from "react";
import "./code.css";
import CertificateModal from "./CertificateModal";
import techfest2025 from "./images/techfest2025.jpg";
import reach26 from "./images/reach26.jpg";

const ITEMS = [
  { image: techfest2025, title: "Science Tech Fest 2025", details: ["Tech Connect – Certificate of Participation", "Neon Trap – Certificate of Participation", "Prompt Verse – Certificate of Participation"] },
  { image: reach26, title: "REACH'26 – UI Odyssey", details: ["Second Place", "Team of 2 Members", "Mohanasundaram V", "Mohamed Yaseen", "Won ₹1,600 Cash Prize"] },
];
function CollegeAchievements() {
  const [preview, setPreview] = useState(null);
  return (
    <section id="college-achievements" className="college-achievements" data-aos="fade-right">
      <div className="achievements-content">
        <h2>College Achievements</h2>
        <p className="subtitle">My achievements, participation and competition awards during my college journey. Click an image to preview it.</p>
        <div className="achievement-grid">
          {ITEMS.map((c) => (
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
export default CollegeAchievements;
