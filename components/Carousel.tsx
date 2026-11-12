"use client";
import { useEffect, useState } from "react";
import CarArt from "./CarArt";
import { assets } from "@/lib/assets";

const slides: { title: string; label: string; body?: string }[] = [
  { title: "Hidden Aero", label: "Hidden aero detail",
    body: "Designed to be minimalist yet highly technical. Hidden headlights, a full-length taillight and flush-mounted aerodynamics conceal the vehicle’s true form. It is grounded by super light wheels with thin spokes that reinforce its structural strength when lean rebound." },
  { title: "Ano White", label: "Roadster in Ano White",
    body: "Ano White paint takes inspiration from the harshness of space, plus electrical. A multi-layer pearl finish engineered to scatter light at every angle, giving the bodywork a liquid-metal depth that shifts from cool silver to warm glow under different skies." },
  { title: "Roadster detail 3", label: "Roadster detail 3" },
  { title: "Roadster detail 4", label: "Roadster detail 4" },
  { title: "Roadster detail 5", label: "Roadster detail 5" },
];

export default function Carousel() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (i: number) => setIdx((i + slides.length) % slides.length);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="viewport">
        <div className="track" style={{ transform: `translateX(-${idx * 100}%)` }}>
          {slides.map((s, i) => (
            <div className={`slide${s.body ? "" : " solo"}`} key={s.title}>
              <div className="img"><CarArt scene="side" label={s.label} src={assets.carousel[i]} /></div>
              {s.body && <div className="txt"><h3 className="h-acc">{s.title}</h3><p>{s.body}</p></div>}
            </div>
          ))}
        </div>
      </div>
      <div className="controls">
        <button className="arrow" aria-label="Previous" onClick={() => go(idx - 1)}>‹</button>
        <div className="dots">
          {slides.map((s, i) => (
            <button key={s.title} aria-label={`Show ${s.title}`} className={`dot${i === idx ? " active" : ""}`} onClick={() => go(i)} />
          ))}
        </div>
        <button className="arrow" aria-label="Next" onClick={() => go(idx + 1)}>›</button>
      </div>
    </div>
  );
}
