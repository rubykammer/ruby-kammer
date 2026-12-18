import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { locales, pageHref, pages } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";

// Every page in both languages, each pointing to its other-language version.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    { path: "", priority: 1 },
    ...pages.map((path) => ({ path, priority: 0.8 })),
    ...projects.map((p) => ({ path: `/work/${p.slug}`, priority: 0.7 })),
  ];

  return paths.flatMap(({ path, priority }) => {
    const languages = { en: siteUrl + pageHref("en", path), it: siteUrl + pageHref("it", path) };
    return locales.map((lang) => ({
      url: languages[lang],
      changeFrequency: "monthly" as const,
      priority,
      alternates: { languages },
    }));
  });
}
