import React, { useEffect, useRef, useState } from "react";

// Scroll-triggered reveal wrapper (respects reduced-motion via CSS + JS guard)
export function Reveal({ children, className = "", delay = "", style }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("visible"); return;
    }
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add("visible"); obs.disconnect(); }
    }, { threshold: 0.12 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return <div ref={ref} style={style} className={`reveal ${delay} ${className}`}>{children}</div>;
}

export function Loader() {
  return (
    <div className="loader" role="status" aria-label="Loading portfolio">
      <div className="loader-name">Mohanasundaram&nbsp;<span className="grad-text">V</span></div>
      <div className="loader-bar"><span /></div>
      <div className="loader-sub">Portfolio loading</div>
    </div>
  );
}

// Desktop-only custom cursor: small dot + trailing ring that grows over links/buttons
export function Cursor() {
  const dotRef = useRef(null), ringRef = useRef(null);
  useEffect(() => {
    if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = null;
    const pos = { x: -100, y: -100 }, ring = { x: -100, y: -100 };
    const onMove = (e) => {
      pos.x = e.clientX; pos.y = e.clientY;
      if (dotRef.current) dotRef.current.style.transform = `translate(${e.clientX}px,${e.clientY}px) translate(-50%,-50%)`;
      const t = e.target.closest("a,button,.gallery-card");
      if (ringRef.current) ringRef.current.classList.toggle("grow", !!t);
      if (!raf) {
        const step = () => {
          ring.x += (pos.x - ring.x) * 0.16; ring.y += (pos.y - ring.y) * 0.16;
          if (ringRef.current) ringRef.current.style.transform = `translate(${ring.x}px,${ring.y}px) translate(-50%,-50%)`;
          raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      }
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => { window.removeEventListener("mousemove", onMove); if (raf) cancelAnimationFrame(raf); };
  }, []);
  return <><div ref={dotRef} className="cursor-dot" aria-hidden="true" /><div ref={ringRef} className="cursor-ring" aria-hidden="true" /></>;
}

export function ScrollProgress() {
  const ref = useRef(null);
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return; ticking = true;
      requestAnimationFrame(() => {
        const h = document.documentElement;
        const max = h.scrollHeight - h.clientHeight;
        if (ref.current) ref.current.style.width = `${max > 0 ? (h.scrollTop / max) * 100 : 0}%`;
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <div ref={ref} className="scroll-progress" aria-hidden="true" />;
}

export function ScrollTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!visible) return null;
  return (
    <button className="scroll-top" aria-label="Scroll back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
      <i className="bx bx-up-arrow-alt" />
    </button>
  );
}

// Typewriter for hero roles
export function Typing({ words }) {
  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [text, setText] = useState(reduced ? words[0] : "");
  useEffect(() => {
    if (reduced) return;
    let wi = 0, ci = 0, deleting = false, t;
    const step = () => {
      const word = words[wi];
      if (!deleting) {
        ci++; setText(word.slice(0, ci));
        if (ci === word.length) { deleting = true; t = setTimeout(step, 1600); return; }
        t = setTimeout(step, 85);
      } else {
        ci--; setText(word.slice(0, ci));
        if (ci === 0) { deleting = false; wi = (wi + 1) % words.length; t = setTimeout(step, 350); return; }
        t = setTimeout(step, 45);
      }
    };
    t = setTimeout(step, 400);
    return () => clearTimeout(t);
  }, [words, reduced]);
  return <span>{text}<span className="caret" aria-hidden="true" /></span>;
}

export function SectionHead({ label, title, accent, sub }) {
  return (
    <Reveal className="sec-head">
      <div className="sec-label">{label}</div>
      <h2>{title} {accent && <span className="grad-text">{accent}</span>}</h2>
      {sub && <p className="sec-sub">{sub}</p>}
    </Reveal>
  );
}
