import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve AVIF where supported, WebP otherwise: much smaller than the PNG sources.
    formats: ["image/avif", "image/webp"],
  },
  // English is served without a prefix ("/", "/services", "/work/navia"…) from the /en pages,
  // Italian under "/it". Keep the page list in step with `pages` in lib/i18n.ts.
  async rewrites() {
    return [
      { source: "/", destination: "/en" },
      { source: "/:page(work|services|about|contact)", destination: "/en/:page" },
      { source: "/work/:slug", destination: "/en/work/:slug" },
    ];
  },
  // Keep one address per page: /en and /en/… go to the unprefixed English address.
  async redirects() {
    return [
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/:path+", destination: "/:path+", permanent: true },
    ];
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
