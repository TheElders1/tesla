"use client";
import { useEffect, useState } from "react";

const links = ["Vehicles", "Energy", "Charging", "Robotaxi", "Semi", "Discover", "Shop"];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <nav className={`nav${scrolled ? " scrolled" : ""}`}>
      <div className="logo">TESLA</div>
      <div className="menu">{links.map((l) => <a key={l} href="#">{l}</a>)}</div>
      <div className="icons">
        <svg viewBox="0 0 24 24" aria-label="Language"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></svg>
        <svg viewBox="0 0 24 24" aria-label="Account"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></svg>
      </div>
    </nav>
  );
}
