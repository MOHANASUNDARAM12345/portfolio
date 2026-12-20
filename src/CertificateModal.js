import React, { useEffect } from "react";
import { playClick } from "./Sound";

// Shared preview popup for certificates / achievement images.
function CertificateModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [item, onClose]);
  if (!item) return null;
  return (
    <div className="cert-modal-overlay" role="dialog" aria-modal="true" aria-label={`${item.title} preview`} onClick={onClose}>
      <div className="cert-modal" onClick={(e) => e.stopPropagation()}>
        <img src={item.image} alt={item.title} />
        <h3>{item.title}</h3>
        {item.achievement && <p style={{ whiteSpace: "pre-line" }}>{item.achievement}</p>}
        {item.details && <p>{item.details}</p>}
        <button className="btn cert-modal-close" onClick={() => { playClick(); onClose(); }} autoFocus>
          <i className="bx bx-x"></i> Close
        </button>
      </div>
    </div>
  );
}
export default CertificateModal;
