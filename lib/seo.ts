import type { Metadata } from "next";
import { getDictionary, pageHref, type Locale } from "@/lib/i18n";
import { siteUrl, studioName } from "@/lib/site";

// The social preview image (app/opengraph-image.tsx) sits outside the language folder,
// so every page links it here. Keep size and alt in step with that file.
const ogImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Second Take Studio — Websites and web apps, designed and built.",
};

/**
 * Title, description, canonical address, the other-language address and link previews
 * for one page. `path` is the page's path without the language, e.g. "/services".
 * `title` is used as given when `absolute` is set; otherwise the layout adds "| Second Take Studio".
 */
export function pageMetadata({
  lang,
  path,
  title,
  description,
  absolute = false,
}: {
  lang: Locale;
  path: string;
  title: string;
  description: string;
  absolute?: boolean;
}): Metadata {
  const url = pageHref(lang, path);
  const fullTitle = absolute ? title : `${title} | ${studioName}`;

  return {
    metadataBase: new URL(siteUrl),
    title: absolute ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      // tells search engines about the other language version of this same page
      languages: { en: pageHref("en", path), it: pageHref("it", path), "x-default": pageHref("en", path) },
    },
    openGraph: {
      type: "website",
      url,
      siteName: studioName,
      title: fullTitle,
      description,
      locale: getDictionary(lang).meta.ogLocale,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
    },
  };
}
