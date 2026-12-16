import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Route changes cross-fade through the browser's View Transitions API;
    // browsers without it simply swap pages.
    viewTransition: true,
  },
  images: {
    // Next 16 requires an allow-list of qualities.
    qualities: [72, 80],
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // The constituencies page keeps its /wards route; this alias matches its
    // new title, "Wajir's Six Constituencies".
    return [{ source: "/constituencies", destination: "/wards", permanent: true }];
  },
};

export default nextConfig;
