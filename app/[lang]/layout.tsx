import type { Metadata, Viewport } from "next";
import { Lato, Unbounded } from "next/font/google";
import { founder, siteUrl, studioName } from "@/lib/site";
import { getDictionary, hasLocale, locales } from "@/lib/i18n";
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

// Site-wide defaults. Each page sets its own title, description, canonical address
// and link previews with pageMetadata() from lib/seo.ts.
export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang: raw } = await params;
  const lang = hasLocale(raw) ? raw : "en";
  const { meta } = getDictionary(lang);

  return {
    metadataBase: new URL(siteUrl),
    title: { default: meta.title, template: `%s | ${studioName}` },
    description: meta.description,
    applicationName: studioName,
    authors: [{ name: founder }],
  };
}

export const viewport: Viewport = {
  themeColor: "#FFFAF5",
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  return (
    <html lang={hasLocale(lang) ? lang : "en"} className={`${lato.variable} ${unbounded.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
