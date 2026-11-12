import Image from "next/image";
// Stand-in artwork drawn in SVG. Swap <CarArt> for <Image> once real photos are available.
type Scene = "hero" | "side" | "space" | "thr" | "steam" | "red";

function Side() {
  return (
    <svg className="car" viewBox="0 0 600 220" aria-hidden="true">
      <defs>
        <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9d9de" /><stop offset=".55" stopColor="#8d8d96" /><stop offset="1" stopColor="#2a2a30" />
        </linearGradient>
      </defs>
      <path d="M20 150 L150 118 Q300 40 470 70 L585 128 L590 160 L20 160Z" fill="url(#bd)" />
      <path d="M190 112 Q300 58 440 78 L500 112Z" fill="#17171b" opacity=".85" />
      {[150, 470].map((x) => (
        <g key={x}><circle cx={x} cy="162" r="40" fill="#0c0c0e" /><circle cx={x} cy="162" r="26" fill="#2c2c32" /></g>
      ))}
    </svg>
  );
}

function Rear() {
  return (
    <svg className="car" viewBox="0 0 400 260" aria-hidden="true">
      <defs>
        <linearGradient id="rb" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b9b9c0" /><stop offset="1" stopColor="#2b2b31" />
        </linearGradient>
      </defs>
      <path d="M110 30 H290 L330 110 L380 150 V215 H20 V150 L70 110Z" fill="url(#rb)" />
      <rect x="40" y="150" width="320" height="5" rx="2" fill="#e2231a" />
      <rect x="165" y="165" width="70" height="26" rx="3" fill="#cfcfd4" />
      <path d="M60 215v25M140 215v25M260 215v25M340 215v25" stroke="#111" strokeWidth="14" />
    </svg>
  );
}

export default function CarArt({ scene, label, src, priority = false }: { scene: Scene; label: string; src?: string; priority?: boolean }) {
  if (src) {
    return (
      <div className="art has-img">
        <Image src={src} alt={label} fill priority={priority} sizes="100vw" style={{ objectFit: "cover" }} />
      </div>
    );
  }
  return (
    <div className={`art s-${scene}`} role="img" aria-label={label}>
      {scene === "hero" || scene === "thr" ? <Rear /> : scene === "red" ? null : <Side />}
    </div>
  );
}
