import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve AVIF where supported, WebP otherwise: much smaller than the PNG sources.
    formats: ["image/avif", "image/webp"],
  },
  // English is served at "/" (from the /en page), Italian at "/it".
  async rewrites() {
    return [{ source: "/", destination: "/en" }];
  },
  // Keep one address per language: /en goes to "/".
  async redirects() {
    return [{ source: "/en", destination: "/", permanent: true }];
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
