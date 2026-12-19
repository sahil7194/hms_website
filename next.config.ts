import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Let phones and other devices on the local network open the dev server by this Mac's LAN address
  // (dev only; production builds ignore it). Update it if the Mac's IP changes.
  allowedDevOrigins: ["192.168.1.2"],
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
