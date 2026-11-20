import Image from "next/image";
import CarArt from "@/components/CarArt";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import { assets } from "@/lib/assets";
import VideoPlayer from "@/components/VideoPlayer";

const specs = [
  { value: "1.9s", label: "0–60 mph¹" },
  { value: "250+", label: "mph top speed¹" },
  { value: "620mi", label: "range¹" },
  { value: "4", label: "seats" },
];

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <section className="hero" id="top">
          <div className="hero-media"><CarArt scene="hero" label="Tesla Roadster against a dark studio backdrop" src={assets.hero} priority /></div>
          <div className="hero-shade" />
          <div className="hero-content">
            <p className="eyebrow hero-eyebrow">The next generation of electric performance</p>
            <h1>Roadster<span className="hero-period">.</span></h1>
            <p className="hero-copy">The quickest car in the world, with record-setting acceleration, range and performance.</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#reserve">Reserve your Roadster <span aria-hidden="true">↗</span></a>
              <a className="text-link" href="#performance">Explore performance <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <div className="hero-bottom"><span>All electric. All adrenaline.</span><a href="#design" aria-label="Scroll to Roadster design">Scroll to explore <span>↓</span></a></div>
          <div className="hero-index">01 <i /> 06</div>
        </section>

        <section className="spec-strip" aria-label="Estimated performance specifications">
          {specs.map((spec, i) => <div className="spec" key={spec.label}><strong>{spec.value}</strong><span>{spec.label}</span><small>0{i + 1}</small></div>)}
          <p className="spec-note">¹ Tesla-published estimates. Final specifications may vary.</p>
        </section>

        <Reveal className="editorial-section" id="design">
          <div className="section-heading">
            <p className="eyebrow">01 / Design without compromise</p>
            <h2>Made to move<br /><em>you.</em></h2>
            <p className="section-intro">Every curve has a purpose. Roadster pairs a sculpted silhouette with a driver-focused cabin and the unmistakable presence of a true performance car.</p>
            <a className="text-link" href="#gallery">Discover the details <span>↓</span></a>
          </div>
          <div className="design-image"><CarArt scene="side" label="Roadster side profile" src={assets.pilot} /></div>
          <span className="image-caption">Form follows feeling — Roadster in profile</span>
        </Reveal>

        <Reveal className="gallery-section" id="gallery">
          <div className="gallery-heading"><div><p className="eyebrow">02 / A closer look</p><h2>Every angle.<br /><em>Every detail.</em></h2></div><p>Designed to turn air into advantage and every glance into a double take.</p></div>
          <div className="gallery-grid">
            <figure className="gallery-large"><Image src={assets.carousel[0]} alt="Roadster aerodynamic body detail" fill sizes="(max-width: 760px) 100vw, 60vw" /><figcaption>01 — Aerodynamics, sculpted</figcaption></figure>
            <figure className="gallery-small"><Image src={assets.carousel[1]} alt="Roadster finish catching the light" fill sizes="(max-width: 760px) 100vw, 35vw" /><figcaption>02 — A finish in motion</figcaption></figure>
            <figure className="gallery-wide"><Image src={assets.carousel[2]} alt="Roadster exterior detail" fill sizes="(max-width: 760px) 100vw, 50vw" /><figcaption>03 — Precision from every perspective</figcaption></figure>
            <figure className="gallery-small"><Image src={assets.carousel[3]} alt="Roadster detail in dramatic lighting" fill sizes="(max-width: 760px) 100vw, 35vw" /><figcaption>04 — Designed to command attention</figcaption></figure>
            <figure className="gallery-wide"><Image src={assets.carousel[4]} alt="Roadster design study" fill sizes="(max-width: 760px) 100vw, 50vw" /><figcaption>05 — The Roadster form</figcaption></figure>
          </div>
        </Reveal>

        <Reveal className="performance-section" id="performance">
          <div className="performance-photo"><CarArt scene="space" label="Roadster beneath a star-filled sky" src={assets.world} /></div>
          <div className="performance-copy"><p className="eyebrow">03 / Performance without a ceiling</p><h2>Leave ordinary<br /><em>behind.</em></h2><p>Instant electric torque meets painstakingly engineered aerodynamics. Roadster is designed to make the impossible feel immediate.</p><a className="text-link" href="#reserve">See reservation options <span>↗</span></a></div>
          <div className="speed-line" aria-hidden="true" />
        </Reveal>

        <Reveal className="feature-section">
          <div className="feature-intro"><p className="eyebrow">The details make the difference</p><h2>Technology<br />with <em>intent.</em></h2></div>
          <div className="feature-list">
            <article><span>01</span><div><h3>Active aerodynamics</h3><p>Adaptive surfaces work with the airflow to balance low drag and high downforce.</p></div><b>↗</b></article>
            <article><span>02</span><div><h3>All-electric powertrain</h3><p>Immediate response and all-wheel drive put confident control at your fingertips.</p></div><b>↗</b></article>
            <article><span>03</span><div><h3>Driver-first cockpit</h3><p>A focused interior brings the road, the controls and up to four occupants together.</p></div><b>↗</b></article>
          </div>
        </Reveal>

        <Reveal className="augment-section">
          <div className="augment-photo"><CarArt scene="steam" label="Roadster with optional SpaceX package" src={assets.gravity} /></div>
          <div className="augment-card"><p className="eyebrow">04 / Optional package</p><h2>Roadster,<br /><em>augmented.</em></h2><p>Explore the optional SpaceX package and its cold-gas thrusters. Package availability, features and use are subject to Tesla’s terms and regional restrictions.</p><a className="text-link" href="https://www.tesla.com/roadster" target="_blank" rel="noreferrer">Package details at Tesla <span>↗</span></a></div>
          <div className="augment-detail"><CarArt scene="side" label="Roadster package details" src={assets.augments} /></div>
        </Reveal>

        <Reveal className="film-section" id="film">
          <div className="film-heading"><p className="eyebrow">05 / Feel the road</p><h2>More than a number.</h2></div>
          <VideoPlayer />
          <p className="film-caption">Roadster — built to be experienced.</p>
        </Reveal>

        <Reveal className="reserve-section" id="reserve">
          <div className="reserve-image"><CarArt scene="side" label="Tesla Roadster ready for its next chapter" src={assets.end} /></div>
          <div className="reserve-content"><p className="eyebrow">06 / Your next chapter starts here</p><h2>Make room<br />for <em>Roadster.</em></h2><p>Register your interest and get the latest information on availability, specifications and reservation details.</p><a className="btn btn-primary" href="https://www.tesla.com/roadster" target="_blank" rel="noreferrer">Visit Tesla Roadster <span aria-hidden="true">↗</span></a><small>Opens the official Tesla Roadster page. Reservations and availability are managed by Tesla.</small></div>
          <div className="reserve-foot"><span>TESLA / ROADSTER</span><span>Designed for the drive of a lifetime.</span></div>
        </Reveal>
      </main>
      <footer className="site-footer"><a href="#top" className="footer-mark">TESLA</a><span>© 2026 Tesla, Inc.</span><div><a href="#design">Design</a><a href="#performance">Performance</a><a href="#reserve">Reservations</a></div><a href="https://www.tesla.com/legal" target="_blank" rel="noreferrer">Privacy &amp; Legal ↗</a></footer>
    </>
  );
}
