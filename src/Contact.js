import React, { useRef, useEffect, useState } from "react";
import emailjs from "@emailjs/browser";
import "./code.css";
import { playClick, playSuccess } from "./Sound";

function Contact() {
  const form = useRef();
  const [currentLocation, setCurrentLocation] = useState("Fetching location...");
  const [status, setStatus] = useState(null); // {type:'success'|'error', msg}
  const [sending, setSending] = useState(false);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude, lon = position.coords.longitude;
        try {
          const response = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`);
          const data = await response.json();
          setCurrentLocation(`${data.address.city || data.address.town}, ${data.address.state}, India`);
        } catch (e) { setCurrentLocation("Unable to get location"); }
      },
      () => setCurrentLocation("Location permission denied")
    );
  }, []);

  const sendEmail = async (e) => {
    e.preventDefault();
    const fd = new FormData(form.current);
    const email = (fd.get("from_email") || "").trim();
    if (!fd.get("from_name")?.toString().trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        !fd.get("subject")?.toString().trim() || !fd.get("message")?.toString().trim()) {
      setStatus({ type: "error", msg: "Please fill all fields with a valid email address." });
      return;
    }
    setSending(true); setStatus(null);
    try {
      // Existing EmailJS configuration — unchanged.
      await emailjs.sendForm("service_oq3cr79", "template_y9btmme", form.current, "RFxyf0h4TjcO44U4f");
      playSuccess();
      setStatus({ type: "success", msg: "Message sent successfully! Thank you for reaching out." });
      e.target.reset();
    } catch (error) {
      console.log(error);
      setStatus({ type: "error", msg: "Failed to send message. Please try again or email me directly." });
    } finally { setSending(false); }
  };

  const info = [
    ["bx bx-user", "Name", "Mohanasundaram V", null],
    ["bx bx-envelope", "Email", "sundaramm838@gmail.com", "mailto:sundaramm838@gmail.com"],
    ["bx bx-phone", "Phone", "+91 8778704084", "tel:+918778704084"],
    ["bx bx-map", "Current Location", currentLocation, null],
    ["bx bx-briefcase", "Status", "Available for Internship", null],
  ];
  return (
    <section id="contact" className="contact" data-aos="fade-up">
      <div className="contact-content">
        <h2>Contact Me</h2>
        <p className="contact-subtitle">Let's connect! Feel free to reach out for internships, projects or collaboration.</p>
        <div className="contact-container">
          <div className="contact-info">
            {info.map(([cls, h, p, href]) => (
              <div className="info-box" key={h}>
                <i className={cls}></i>
                <div><h3>{h}</h3>{href ? <a href={href}>{p}</a> : <p>{p}</p>}</div>
              </div>
            ))}
          </div>
          <form ref={form} onSubmit={sendEmail} noValidate>
            {status && <div className={`form-status ${status.type}`} role={status.type === "error" ? "alert" : "status"}>{status.msg}</div>}
            <label htmlFor="cf-name">Your Name</label>
            <input id="cf-name" type="text" name="from_name" placeholder="Enter Your Name" required autoComplete="name" />
            <label htmlFor="cf-email">Your Email</label>
            <input id="cf-email" type="email" name="from_email" placeholder="Enter Your Email" required autoComplete="email" />
            <label htmlFor="cf-subject">Subject</label>
            <input id="cf-subject" type="text" name="subject" placeholder="Enter Subject" required />
            <label htmlFor="cf-message">Message</label>
            <textarea id="cf-message" name="message" rows="6" placeholder="Enter Your Message" required></textarea>
            <button type="submit" className="btn" disabled={sending} onClick={() => playClick()}>
              <i className="bx bx-send"></i> {sending ? "Sending…" : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
export default Contact;
