"use client";
import { useState } from "react";
import CarArt from "./CarArt";
import { assets } from "@/lib/assets";

export default function VideoPlayer() {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="player">
      {playing ? (
        <video src={assets.video} controls autoPlay playsInline style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      ) : (
        <>
          <CarArt scene="side" label="Tesla live presentation" src={assets.end} />
          <button className="play" aria-label="Play video" onClick={() => setPlaying(true)}>
            <span className="circle"><span className="triangle" /></span>
          </button>
          <div className="live">TESLA LIVE</div>
        </>
      )}
    </div>
  );
}
