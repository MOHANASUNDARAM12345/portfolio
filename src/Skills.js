import React from "react";
import "./code.css";

// Only skills already present in the original project / certificates / projects.
const CATEGORIES = [
  { icon: "bx-code-alt", title: "Programming Languages", skills: [
    ["devicon-java-plain colored", "Java"], ["devicon-python-plain colored", "Python"],
    ["devicon-javascript-plain colored", "JavaScript"], ["devicon-c-plain colored", "C"]] },
  { icon: "bx-layout", title: "Frontend", skills: [
    ["devicon-html5-plain colored", "HTML5"], ["devicon-css3-plain colored", "CSS3"],
    ["devicon-react-original colored", "React.js"]] },
  { icon: "bx-data", title: "Database", skills: [["devicon-mysql-plain colored", "MySQL"]] },
  { icon: "bx-git-branch", title: "Tools & Version Control", skills: [
    ["devicon-git-plain colored", "Git"], ["devicon-github-original", "GitHub"]] },
  { icon: "bx-bulb", title: "Core Concepts", skills: [
    ["bx bx-cube", "Object-Oriented Programming"], ["bx bx-folder", "File Handling"],
    ["bx bx-list-ul", "Exception Handling"], ["bx bx-data", "CRUD Operations"]] },
];
function Skills() {
  return (
    <section id="skills" className="skills-section" data-aos="fade-up">
      <div className="skills-inner">
        <h2>Technical Skills</h2>
        <p className="subtitle">Technologies and concepts I use to build software</p>
        <div className="skills-grid">
          {CATEGORIES.map((cat) => (
            <article className="skill-category" key={cat.title}>
              <h3><i className={`bx ${cat.icon}`}></i>{cat.title}</h3>
              <div className="skill-chips">
                {cat.skills.map(([cls, name]) => (
                  <span className="skill-chip" key={name}><i className={cls}></i>{name}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export default Skills;
