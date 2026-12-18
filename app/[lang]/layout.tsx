import type { Metadata, Viewport } from "next";
import { Lato, Unbounded } from "next/font/google";
import { founder, siteUrl, studioName } from "@/lib/site";
import { getDictionary, hasLocale, localePath, locales } from "@/lib/i18n";
import "../globals.css";

const lato = Lato({
  weight: ["400", "700", "900"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-lato",
});

// Wide, modern display face for the wordmark and headings (variable font).
const unbounded = Unbounded({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-unbounded",
});

// Build both languages ahead of time: /en (served at "/") and /it.
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

// The social preview image (app/opengraph-image.tsx) sits outside the language folder,
// so link it here for both languages. Keep size and alt in step with that file.
const ogImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Second Take Studio — Websites and web apps, designed and built.",
};

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang: raw } = await params;
  const lang = hasLocale(raw) ? raw : "en";
  const { meta } = getDictionary(lang);
  const path = localePath(lang);

  return {
    metadataBase: new URL(siteUrl),
    title: meta.title,
    description: meta.description,
    applicationName: studioName,
    authors: [{ name: founder }],
    alternates: {
      canonical: path,
      // tells search engines about the other language version
      languages: { en: "/", it: "/it", "x-default": "/" },
    },
    openGraph: {
      type: "website",
      url: path,
      siteName: studioName,
      title: meta.title,
      description: meta.description,
      locale: meta.ogLocale,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: [ogImage],
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#0F172A",
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  return (
    <html lang={hasLocale(lang) ? lang : "en"} className={`${lato.variable} ${unbounded.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
