import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
  images: {
    // Photos and renders in /public are served as AVIF/WebP at the right size.
    formats: ["image/avif", "image/webp"],
    // 60: cover posters and the event backdrop. 75: product renders and most photos.
    qualities: [60, 70, 75, 85],
  },
};

export default nextConfig;
