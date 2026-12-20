import { useEffect, useState } from "react";
import "./ScrollTop.css";
import { playWhoosh } from "./Sound";

function ScrollTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const toggleVisibility = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);
  const scrollToTop = () => {
    playWhoosh();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    visible && (
      <button className="scroll-top" onClick={scrollToTop} aria-label="Scroll back to top">
        <i className="bx bx-up-arrow-alt"></i>
      </button>
    )
  );
}
export default ScrollTop;
