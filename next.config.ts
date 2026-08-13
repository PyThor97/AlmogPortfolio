import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [],
  },
  // Lets you open the dev server from another device on the LAN (phone testing)
  // without Next blocking HMR and other /_next dev resources. Dev only.
  allowedDevOrigins: ["192.168.1.4", "192.168.1.*"],
};

export default nextConfig;
