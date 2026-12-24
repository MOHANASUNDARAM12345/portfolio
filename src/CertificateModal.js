import React, { useEffect } from "react";

export default function CertificateModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [item, onClose]);
  if (!item) return null;
  return (
    <div className="cert-overlay" role="dialog" aria-modal="true" aria-label={`${item.title} preview`} onClick={onClose}>
      <div className="cert-modal" onClick={(e) => e.stopPropagation()}>
        <img src={item.image} alt={item.title} />
        <h3>{item.title}</h3>
        {item.achievement && <p style={{ whiteSpace: "pre-line" }}>{item.achievement}</p>}
        {item.details && <p>{item.details}</p>}
        <button className="cert-close" onClick={onClose} autoFocus><i className="bx bx-x" /> Close</button>
      </div>
    </div>
  );
}
