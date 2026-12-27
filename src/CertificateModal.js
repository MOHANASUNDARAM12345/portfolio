import React, { useEffect } from "react";

export default function CertificateModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [item, onClose]);
  if (!item || !item.image) return null;
  return (
    <div className="cert-overlay" role="dialog" aria-modal="true" aria-label={`${item.title} preview`} onClick={onClose}>
      <div className="cert-modal" onClick={(e) => e.stopPropagation()}>
        <img src={item.image} alt={item.title} />
        {item.issuer && <p className="m-issuer">{item.issuer}</p>}
        <h3>{item.title}</h3>
        {item.detail && <p>{item.detail}</p>}
        {item.details && <p>{item.details}</p>}
        {item.achievement && <p>{item.achievement}</p>}
        {item.date && <p>{item.date}</p>}
        <button className="cert-close" onClick={onClose} autoFocus><i className="bx bx-x" /> Close</button>
      </div>
    </div>
  );
}
