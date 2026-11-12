import CarArt from "@/components/CarArt";
import Carousel from "@/components/Carousel";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import { assets } from "@/lib/assets";
import VideoPlayer from "@/components/VideoPlayer";

const stroke = { viewBox: "0 0 24 24" };

export default function Page() {
  return (
    <>
      <Nav />

      <section className="hero">
        <div className="bg"><CarArt scene="hero" label="Tesla Roadster rear view" src={assets.hero} priority /></div>
        <div className="wrap content">
          <div className="wordmark">Roadster</div>
          <div className="btn-row">
            <a className="btn" href="#reserve">Reserve Now</a>
            <a className="btn" href="#updates">Get Updates</a>
          </div>
        </div>
        <div className="streak" />
      </section>

      <section className="features">
        <div className="grid">
          <div className="cell"><div className="icon"><svg {...stroke}><path d="M2 14c4-6 16-6 20 0M4 16c3-4 13-4 16 0M12 4v6" /></svg></div><div className="label">Active Aero</div></div>
          <div className="cell"><div className="icon"><svg {...stroke}><path d="M12 3v8M7 13l5 8 5-8M5 11h14" /></svg></div><div className="label">Cold-Gas Thrusters</div></div>
          <div className="cell"><div className="icon"><svg {...stroke}><circle cx="12" cy="12" r="8" /><path d="M12 4v8l5 3" /></svg></div><div className="label">Multi-Mode Suction System</div></div>
        </div>
      </section>

      <Reveal className="split">
        <div className="col-text">
          <h2 className="h-acc">A True Pilot’s Car</h2>
          <p>Roadster can perform at levels unlike any other production car. It goes beyond Plaid to unlock an entirely new dimension of driving. It challenges the limits of design, engineering and physics to deliver an expertly crafted extra-terrestrial vehicle.</p>
        </div>
        <div className="col-img"><CarArt scene="side" label="White Tesla Roadster" src={assets.pilot} /></div>
      </Reveal>

      <Reveal className="carousel"><Carousel /></Reveal>

      <Reveal className="bleed-text">
        <div className="bg"><CarArt scene="space" label="Roadster under the Milky Way" src={assets.world} /></div>
        <div className="content">
          <h2 className="h-acc">Out of This World</h2>
          <p>We already put Roadster in a rocket. Now we put a rocket in Roadster. We created a vehicle capable of next-level performance. Additional SpaceX components can transform that road performance into a truly revolutionary experience.</p>
        </div>
      </Reveal>

      <Reveal className="text-block">
        <div className="inner">
          <h2 className="h-acc">Beyond The Limits of Physics</h2>
          <p>Our multi-mode fan and ground sealing system acts as a downforce generator, pulling air out from beneath the vehicle. This provides enough suction to hold the vehicle upside down, even when stationary. Powered fans and active wings maximize traction and cornering speeds in all conditions, achieving massive downforce at zero speed.</p>
          <p>A next-gen steer-by-wire system offers incredible feedback in various road conditions. Activate Track Mode to lower the car and transform the suspension. High downforce or low drag modes can then be used as needed on the track.</p>
        </div>
      </Reveal>

      <Reveal className="img-only"><CarArt scene="thr" label="Rear thruster pods" /></Reveal>

      <Reveal className="bleed-text">
        <div className="bg"><CarArt scene="steam" label="Roadster hovering in steam" src={assets.gravity} /></div>
        <div className="content">
          <h2 className="h-acc">Gravity Defying</h2>
          <p>Advanced cold-gas thrusters use all-electric actuators to offer precise thrust, completing micro adjustments within a fraction of a second. This helps stabilize the vehicle in flight.</p>
        </div>
      </Reveal>

      <Reveal className="center-bleed">
        <div className="bg"><CarArt scene="red" label="Red taillight bar" /></div>
        <div className="content">
          <h2 className="wordmark" style={{ fontSize: "clamp(36px,6vw,80px)" }}>Light. Speed.</h2>
          <p style={{ color: "#d6d6d6" }}>A single, unbroken bar of light stretches the full width of the rear — signaling what just passed you in a fraction of a second.</p>
        </div>
      </Reveal>

      <Reveal className="perf" id="reserve">
        <h2>Performance</h2>
        <div className="sub">By Reservation</div>
        <p className="desc">Road ready with seating for two. Features active aerodynamics and a multi-mode suction system that maximizes downforce for next-level performance on and off the track.</p>
        <div className="augments">Augments</div>
        <div className="aug-img"><CarArt scene="side" label="Roadster augments" src={assets.augments} /></div>
        <div className="cards">
          <div className="card">
            <span className="tag">Limited Release</span>
            <h3>Thrust</h3>
            <p>Race ready with seating for two. Features a multi-mode suction system paired with cold-gas thrusters in the rear of the vehicle that propel Roadster from 0-60 in under 1 second.</p>
          </div>
          <div className="card">
            <span className="tag">Invite Only</span>
            <h3>Rocket</h3>
            <p>Air ready with seating for two. Features a multi-mode suction system paired with cold-gas thrusters positioned around the perimeter of the vehicle that support forward and upward acceleration as well as lateral rotational movement. So yes, it can fly.</p>
            <div className="note">Note: Not approved for public road use</div>
          </div>
        </div>
      </Reveal>

      <Reveal className="video-sec" id="updates">
        <VideoPlayer />
        <h2>See For Yourself</h2>
        <div className="cap">Feat of strength complete.</div>
      </Reveal>

      <Reveal className="final">
        <div className="wordmark">Roadster</div>
        <div style={{ maxWidth: 1000, margin: "0 auto 34px" }}><CarArt scene="side" label="Tesla Roadster" src={assets.end} /></div>
        <div className="btn-row"><a className="btn light" href="#reserve">Reserve Now</a></div>
        <div className="fine">
          <p>*Available with the Rocket trim only, which is not available in all regions.</p>
          <p>The features and specifications indicated on this page are reflective of our Thrust augment only and are available as an optional upgrade.</p>
        </div>
      </Reveal>

      <footer><span>Tesla © 2026</span><a href="#">Privacy &amp; Legal</a></footer>
    </>
  );
}
