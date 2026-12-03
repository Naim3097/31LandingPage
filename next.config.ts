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
    // Real product photos dropped into /public get served as AVIF/WebP at the right size.
    formats: ["image/avif", "image/webp"],
    qualities: [70, 75, 85],
  },
};

export default nextConfig;
