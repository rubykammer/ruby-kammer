// Site-wide settings used by metadata, the sitemap, robots.txt and the contact links.

// Order: an explicit NEXT_PUBLIC_SITE_URL (set this once you have a custom domain),
// then Vercel's production URL, then localhost for development.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const studioName = "Second Take Studio";
// Business name used on the site (not the stage name).
export const founder = "Ruby Rachel";

// The page titles, descriptions and email subject in each language are in content/i18n.

// Contact: change CONTACT_EMAIL here when the studio address is ready.
export const CONTACT_EMAIL = "ruby.kammer@gmail.com";
export const contactMailto = (subject: string) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;
export const LINKEDIN_URL = "https://www.linkedin.com/in/ruby-kammer";
