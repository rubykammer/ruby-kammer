// Site-wide settings used by metadata, the sitemap and robots.txt.

// Order: an explicit NEXT_PUBLIC_SITE_URL (set this once you have a custom domain),
// then Vercel's production URL, then localhost for development.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const siteTitle = "Ruby Kammer — Web, Content & Growth · AI-first";

export const siteDescription =
  "Ruby Kammer builds websites, landing pages and content that turn visitors into customers, using Claude Code to ship fast. Landing pages, CRO, social & email. Remote, bilingual EN / IT.";
