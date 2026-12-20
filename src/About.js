import React from "react";
import "./code.css";

function About() {
  return (
    <section id="about" className="about" data-aos="fade-right">
      <div className="about-content">
        <h2>About Me</h2>
        <p className="subtitle">Passionate Full Stack Developer | B.Tech Information Technology Student</p>
        <p>Hello! I'm <strong>Mohanasundaram V</strong>, a B.Tech Information Technology student with a strong interest in Full Stack Web Development and Software Engineering.</p>
        <p>I am currently pursuing my B.Tech in Information Technology at <strong>JJ College of Engineering and Technology</strong>, Ammapattai, Trichy, with a CGPA of 7.61. I enjoy building responsive, user-friendly web applications using modern technologies and continuously improve my programming skills through projects and hands-on learning.</p>
        <p>I have hands-on experience in Java, Python, HTML, CSS, JavaScript, React.js, MySQL, Git, and GitHub. I am always eager to explore new technologies and build innovative software solutions.</p>
        <p>I am a quick learner, a collaborative team player, and passionate about improving my technical and problem-solving skills. My career interest lies in Full Stack Development and Software Engineering.</p>
        <div className="about-facts">
          <span><i className="bx bx-graduation-cap"></i>B.Tech — Information Technology</span>
          <span><i className="bx bx-building"></i>JJ College of Engineering and Technology, Trichy</span>
          <span><i className="bx bx-target-lock"></i>Full Stack Development · Software Engineering</span>
        </div>
      </div>
    </section>
  );
}
export default About;
