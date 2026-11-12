/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "digitalassets.tesla.com" }],
  },
};
export default nextConfig;
