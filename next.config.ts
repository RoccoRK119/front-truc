import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ['gcwdhh-3000.csb.app'],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;