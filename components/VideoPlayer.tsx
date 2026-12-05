"use client";
import { useState } from "react";
import CarArt from "./CarArt";
import { assets } from "@/lib/assets";

export default function VideoPlayer() {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="player">
      {playing ? (
        <video src={assets.video} poster={assets.end} controls autoPlay playsInline preload="none" aria-label="Tesla Roadster reveal film" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      ) : (
        <>
          <CarArt scene="side" label="Tesla Roadster reveal film preview" src={assets.end} />
          <button className="play" aria-label="Play video" onClick={() => setPlaying(true)}>
            <span className="circle"><span className="triangle" /></span>
          </button>
          <div className="live">ROADSTER / THE REVEAL</div>
        </>
      )}
    </div>
  );
}
