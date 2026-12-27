import React from "react";
import { PROFILE } from "./data";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <h2 className="footer-name">MOHANASUNDARAM <span>V</span></h2>
        <p className="fsub">Software developer — building useful software, one project at a time.</p>
        <nav className="footer-links" aria-label="Footer">
          <a href="#home">Home</a><a href="#about">About</a><a href="#skills">Skills</a>
          <a href="#projects">Projects</a><a href="#education">Education</a>
          <a href="#certifications">Certifications</a><a href="#achievements">Achievements</a>
          <a href="#resume">Resume</a><a href="#contact">Contact</a>
        </nav>
        <div className="footer-social">
          <a href={PROFILE.socials.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={PROFILE.socials.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={PROFILE.socials.leetcode} target="_blank" rel="noreferrer">LeetCode</a>
          <a href={`mailto:${PROFILE.email}`}>Email</a>
        </div>
        <p className="copyright">© {new Date().getFullYear()} MOHANASUNDARAM V · All Rights Reserved</p>
      </div>
    </footer>
  );
}
