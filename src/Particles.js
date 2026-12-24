import React, { useEffect, useRef } from "react";

// Lightweight hero particle field. Pauses when off-screen / hidden tab,
// and renders nothing animated under prefers-reduced-motion.
function Particles() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    let raf = 0, w = 0, h = 0, running = true, visible = true;
    const DPR = Math.min(window.devicePixelRatio || 1, 1.5);
    let pts = [];

    const resize = () => {
      const r = canvas.parentElement.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = w * DPR; canvas.height = h * DPR;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      const n = Math.min(64, Math.floor((w * h) / 22000));
      pts = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.6 + 0.4,
      }));
    };

    const tick = () => {
      if (running && visible && !document.hidden) {
        ctx.clearRect(0, 0, w, h);
        for (const p of pts) {
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(125,190,255,.55)"; ctx.fill();
        }
        for (let i = 0; i < pts.length; i++) {
          for (let j = i + 1; j < pts.length; j++) {
            const a = pts[i], b = pts[j];
            const d = Math.hypot(a.x - b.x, a.y - b.y);
            if (d < 120) {
              ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
              ctx.strokeStyle = `rgba(139,92,246,${(1 - d / 120) * 0.18})`;
              ctx.lineWidth = 1; ctx.stroke();
            }
          }
        }
      }
      raf = requestAnimationFrame(tick);
    };

    const onVis = () => { running = !document.hidden; };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 });
    resize(); tick();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVis);
    io.observe(canvas);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); document.removeEventListener("visibilitychange", onVis); io.disconnect(); };
  }, []);

  return <canvas ref={ref} className="hero-canvas" aria-hidden="true" />;
}
export default Particles;
