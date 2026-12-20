import React from "react";
import "./Education.css";
import school10 from "./images/school10.jpg";
import school12 from "./images/school12.jpg";
import college from "./images/college.jpg";
import futureJob from "./images/future-job.jpg";

const ITEMS = [
  { img: school10, alt: "SSLC school photo", qual: "SSLC (10th)", inst: "Infant Jesus Higher Secondary School, Maravanur, Manapparai", detail: "Marks: 413 / 500", status: "Completed", cls: "completed" },
  { img: school12, alt: "HSC school photo", qual: "HSC (12th)", inst: "St. Antony's Higher Secondary School, Manjampatty, Manapparai", detail: "Group: Computer Science · Marks: 467 / 600", status: "Completed", cls: "completed" },
  { img: college, alt: "College photo", qual: "B.Tech — Information Technology", inst: "JJ College of Engineering and Technology, Ammapattai, Trichy", detail: "CGPA: 7.61", status: "Pursuing", cls: "studying" },
  { img: futureJob, alt: "Career goal illustration", qual: "Career Goal", inst: "Aspiring Software Developer", detail: "Full Stack Development · Java Development · Python Development · Web Development", status: "Ready", cls: "career" },
];
function Education() {
  return (
    <section className="education" id="education" data-aos="zoom-in">
      <h2 className="heading">My <span>Education</span></h2>
      <p className="edu-subtitle">My academic journey so far</p>
      <div className="edu-timeline">
        {ITEMS.map((it) => (
          <article className="edu-item" key={it.qual}>
            <img src={it.img} alt={it.alt} loading="lazy" />
            <div>
              <h3>{it.qual}</h3>
              <p className="inst">{it.inst}</p>
              <p>{it.detail}</p>
              <span className={it.cls}>{it.status}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
export default Education;
