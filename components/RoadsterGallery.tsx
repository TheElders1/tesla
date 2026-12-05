"use client";

import Image from "next/image";
import { useState } from "react";
import { assets } from "@/lib/assets";

const views = [
  { title: "Hidden aero", kicker: "Form meets function", copy: "Flush surfaces and carefully shaped lines keep the Roadster’s profile clean while working with the air around it.", alt: "Tesla Roadster aerodynamic body detail" },
  { title: "Ano White", kicker: "Light in motion", copy: "A pearl finish catches the light differently from every angle, shifting from cool silver to a warmer glow.", alt: "Tesla Roadster Ano White finish" },
  { title: "Gold Glazed", kicker: "A warmer point of view", copy: "Tinted glass and subtle metallic details bring a distinctive, space-inspired character to the cabin.", alt: "Tesla Roadster glass and trim detail" },
  { title: "Sculpted profile", kicker: "Every line earns its place", copy: "A low silhouette, sculpted bodywork and lightweight-looking details give the Roadster its unmistakable stance.", alt: "Tesla Roadster sculpted profile" },
  { title: "Roadster, in focus", kicker: "Built to be seen", copy: "A closer look at the details that make this all-electric sports car feel unlike anything else on the road.", alt: "Tesla Roadster close-up detail" },
];

export default function RoadsterGallery() {
  const [active, setActive] = useState(0);
  const select = (next: number) => setActive((next + views.length) % views.length);

  const current = views[active];
  return (
    <div className="roadster-gallery" role="region" aria-label="Roadster photo gallery" onKeyDown={(event) => {
      if (event.key === "ArrowRight") { event.preventDefault(); select(active + 1); }
      if (event.key === "ArrowLeft") { event.preventDefault(); select(active - 1); }
    }}>
      <div className="gallery-featured" id="roadster-gallery-view" role="tabpanel" aria-labelledby={`roadster-gallery-tab-${active}`}>
        <Image key={active} src={assets.carousel[active]} alt={current.alt} fill priority={active === 0} sizes="(max-width: 760px) 100vw, 72vw" />
        <div className="gallery-image-shade" />
        <div className="gallery-counter"><span>{String(active + 1).padStart(2, "0")}</span><i />{String(views.length).padStart(2, "0")}</div>
        <div className="gallery-caption" aria-live="polite">
          <span>{current.kicker}</span>
          <h3>{current.title}</h3>
          <p>{current.copy}</p>
        </div>
        <div className="gallery-arrows">
          <button type="button" onClick={() => select(active - 1)} aria-label="Previous Roadster view">←</button>
          <button type="button" onClick={() => select(active + 1)} aria-label="Next Roadster view">→</button>
        </div>
      </div>
      <div className="gallery-selector" role="tablist" aria-label="Choose a Roadster view">
        {views.map((view, index) => (
          <button type="button" role="tab" aria-selected={active === index} aria-controls="roadster-gallery-view" id={`roadster-gallery-tab-${index}`} tabIndex={active === index ? 0 : -1} className={active === index ? "selected" : ""} onClick={() => select(index)} key={view.title}>
            <span className="gallery-thumb"><Image src={assets.carousel[index]} alt="" fill sizes="120px" /></span>
            <span className="gallery-tab-copy"><small>0{index + 1}</small><strong>{view.title}</strong></span>
          </button>
        ))}
      </div>
    </div>
  );
}
