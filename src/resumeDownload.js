import React, { useState } from "react";
import { playClick, playSuccess } from "./Sound";

// Existing Google Sheets tracker (preserved verbatim endpoint + payload fields)
export async function trackAndDownloadResume(name, email) {
  const device = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ? "Mobile" : "Desktop";
  const browser = navigator.userAgent.includes("Chrome") ? "Chrome" :
    navigator.userAgent.includes("Firefox") ? "Firefox" :
    navigator.userAgent.includes("Edg") ? "Edge" :
    navigator.userAgent.includes("Safari") ? "Safari" : "Unknown";
  const os = /Android/i.test(navigator.userAgent) ? "Android" :
    /iPhone|iPad/i.test(navigator.userAgent) ? "iOS" :
    /Windows/i.test(navigator.userAgent) ? "Windows" :
    /Mac/i.test(navigator.userAgent) ? "macOS" :
    /Linux/i.test(navigator.userAgent) ? "Linux" : "Unknown";
  let country = "Unknown", ip = "Unknown";
  try {
    const r = await fetch("https://ipapi.co/json/");
    const d = await r.json();
    country = d.country_name || "Unknown"; ip = d.ip || "Unknown";
  } catch (e) { /* tracker continues with Unknown, as before */ }
  await fetch("https://script.google.com/macros/s/AKfycbwzwnn1SMfy4tSHthDMziB_ZatKvuyVxGc6rikbp80U-EwRcLUOpeeAXn6_HlnjIMf1/exec", {
    method: "POST", mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=UTF-8" },
    body: JSON.stringify({ name, email, device, browser, os, country, ip }),
  });
  const link = document.createElement("a");
  link.href = `${process.env.PUBLIC_URL}/Mohanasundaram_CV.pdf`;
  link.download = "Mohanasundaram_CV.pdf";
  document.body.appendChild(link); link.click(); document.body.removeChild(link);
}

export function ResumeDownloadModal({ open, onClose }) {
  const [name, setName] = useState(""); const [email, setEmail] = useState(""); const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  if (!open) return null;
  const submit = async () => {
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) { setError("Please enter a valid name and email."); return; }
    setError(""); setBusy(true);
    try { await trackAndDownloadResume(name.trim(), email.trim()); playSuccess(); alert("Resume Download Started!"); setName(""); setEmail(""); onClose(); }
    catch (e) { setError("Something went wrong. Please try again."); }
    finally { setBusy(false); }
  };
  return (
    <div className="popup-overlay" role="dialog" aria-modal="true" aria-labelledby="resume-popup-title" onClick={onClose}>
      <div className="popup-box" onClick={(e) => e.stopPropagation()}>
        <h2 id="resume-popup-title">Download Resume</h2>
        <p>Please enter your details to download my resume.</p>
        {error && <p className="form-error" role="alert">{error}</p>}
        <label className="sr-only" htmlFor="cv-name">Your name</label>
        <input id="cv-name" type="text" placeholder="Enter Your Name" value={name} onChange={(e) => setName(e.target.value)} />
        <label className="sr-only" htmlFor="cv-email">Your email</label>
        <input id="cv-email" type="email" placeholder="Enter Your Email" value={email} onChange={(e) => setEmail(e.target.value)} onKeyDown={(e) => e.key === "Enter" && submit()} />
        <div className="popup-buttons">
          <button disabled={busy} onClick={() => { playClick(); submit(); }}>{busy ? "Preparing…" : "Submit & Download"}</button>
          <button onClick={() => { playClick(); onClose(); }}>Cancel</button>
        </div>
      </div>
    </div>
  );
}
