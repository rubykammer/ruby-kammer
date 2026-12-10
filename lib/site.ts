// Site-wide settings used by metadata, the sitemap, robots.txt and the contact links.

// Order: an explicit NEXT_PUBLIC_SITE_URL (set this once you have a custom domain),
// then Vercel's production URL, then localhost for development.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const studioName = "Second Take Studio";
export const byline = "by Ruby Rachel";
// Business name used on the site (not the stage name).
export const founder = "Ruby Rachel";

export const siteTitle = "Second Take Studio — Websites & web apps, designed and built with AI";

export const siteDescription =
  "Custom websites, landing pages and web apps, designed and built fast with Claude Code. Based in Trentino, working remotely.";

// Contact: change CONTACT_EMAIL here when the studio address is ready.
export const CONTACT_EMAIL = "ruby.kammer@gmail.com";
export const CONTACT_SUBJECT = "New project – Second Take Studio";
export const CONTACT_MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(CONTACT_SUBJECT)}`;
export const LINKEDIN_URL = "https://www.linkedin.com/in/ruby-kammer";
