import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// Both language versions, each pointing to the other.
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { en: siteUrl, it: `${siteUrl}/it` };
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1, alternates: { languages } },
    { url: `${siteUrl}/it`, changeFrequency: "monthly", priority: 1, alternates: { languages } },
  ];
}
