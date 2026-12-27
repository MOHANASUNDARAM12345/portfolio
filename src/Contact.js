import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { PROFILE } from "./data";
import { Reveal, SectionHead } from "./fx";

// Existing EmailJS configuration — unchanged.
const SERVICE_ID = "service_oq3cr79";
const TEMPLATE_ID = "template_y9btmme";
const PUBLIC_KEY = "RFxyf0h4TjcO44U4f";

export default function Contact() {
  const form = useRef();
  const [status, setStatus] = useState(null);
  const [sending, setSending] = useState(false);

  const sendEmail = async (e) => {
    e.preventDefault();
    const fd = new FormData(form.current);
    const email = (fd.get("from_email") || "").trim();
    if (!fd.get("from_name")?.toString().trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        !fd.get("subject")?.toString().trim() || !fd.get("message")?.toString().trim()) {
      setStatus({ type: "error", msg: "Please fill in all fields with a valid email address." });
      return;
    }
    setSending(true); setStatus(null);
    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY);
      setStatus({ type: "success", msg: "Message sent successfully! Thank you for reaching out — I’ll reply soon." });
      e.target.reset();
    } catch (error) {
      console.error(error);
      setStatus({ type: "error", msg: `Sending failed right now. Please email me directly at ${PROFILE.email}.` });
    } finally { setSending(false); }
  };

  const info = [
    ["bx bx-envelope", "Email", PROFILE.email, `mailto:${PROFILE.email}`],
    ["bx bxl-linkedin", "LinkedIn", "linkedin.com/in/mohanasundaram-v-237846356", PROFILE.socials.linkedin],
    ["bx bxl-github", "GitHub", "github.com/MOHANASUNDARAM12345", PROFILE.socials.github],
    ["bx bx-phone", "Phone", PROFILE.phone, `tel:+91${PROFILE.phone.replace(/\D/g, "").slice(-10)}`],
    ["bx bx-map", "Location", PROFILE.location, null],
    ["bx bx-briefcase", "Status", "Available for Internship", null],
  ];

  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <SectionHead label="08 · Contact" title="Let’s build" accent="something together"
          sub="Feel free to reach out for internships, projects or collaboration — I usually reply quickly." />
        <div className="contact-grid">
          <div>
            <Reveal>
              <p className="contact-big">Have an idea, an opening, or just want to say hello? <em>My inbox is open.</em></p>
            </Reveal>
            <div className="info-list">
              {info.map(([cls, h, p, href], i) => {
                const inner = (<><span className="ic"><i className={cls} /></span><span><h3>{h}</h3><p>{p}</p></span></>);
                return (
                  <Reveal key={h} delay={i % 3 === 1 ? "reveal-d1" : i % 3 === 2 ? "reveal-d2" : ""}>
                    {href
                      ? <a className="info-box" href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>{inner}</a>
                      : <div className="info-box">{inner}</div>}
                  </Reveal>
                );
              })}
            </div>
          </div>
          <Reveal delay="reveal-d1">
            <form ref={form} onSubmit={sendEmail} noValidate className="contact-form">
              {status && (
                <div className={`form-status ${status.type}`} role={status.type === "error" ? "alert" : "status"}>
                  {status.msg}
                </div>
              )}
              <div className="form-row">
                <span>
                  <label htmlFor="cf-name">Your Name</label>
                  <input id="cf-name" type="text" name="from_name" placeholder="Enter your name" required autoComplete="name" />
                </span>
                <span>
                  <label htmlFor="cf-email">Your Email</label>
                  <input id="cf-email" type="email" name="from_email" placeholder="Enter your email" required autoComplete="email" />
                </span>
              </div>
              <span>
                <label htmlFor="cf-subject">Subject</label>
                <input id="cf-subject" type="text" name="subject" placeholder="Enter subject" required />
              </span>
              <span>
                <label htmlFor="cf-message">Message</label>
                <textarea id="cf-message" name="message" rows="6" placeholder="Enter your message…" required />
              </span>
              <button type="submit" className="btn btn-primary" disabled={sending} style={{ alignSelf: "flex-start" }}>
                <i className="bx bx-send" /> {sending ? "Sending…" : "Send Message"}
              </button>
              <p className="form-mail">
                Prefer email? Write to <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
