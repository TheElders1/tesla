// Tesla CDN assets. For production, download these into /public and point here instead.
const img = (name: string) =>
  "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/" + name;

export const assets = {
  hero: img("Roadster-01-Hero-Desktop.jpg"),
  pilot: img("Roadster-02-Pilot-Desktop.jpg"),
  carousel: [1, 2, 3, 4, 5].map((n) => img(`Roadster-03-Carousel-Slide-${n}-Desktop.jpg`)),
  world: img("Roadster-04-World-Desktop.jpg"),
  gravity: img("Roadster-06-Gravity-Desktop.jpg"),
  augments: img("Roadster-07-Augments-Desktop.jpg"),
  end: img("Roadster-08-End-Desktop.jpg"),
  video: "https://digitalassets.tesla.com/tesla-contents/video/upload/f_auto,q_auto/Roadster-Livestream.mp4",
};
