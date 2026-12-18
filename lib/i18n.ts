// Languages: English lives at "/", Italian at "/it".
import { en, type Dictionary } from "@/content/i18n/en";
import { it } from "@/content/i18n/it";

export const locales = ["en", "it"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

const dictionaries: Record<Locale, Dictionary> = { en, it };

export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];

/** The home page address for a language: "/" for English, "/it" for Italian. */
export const localePath = (locale: Locale) => (locale === defaultLocale ? "/" : `/${locale}`);

/**
 * The address of a page in a language. `path` is the page's path without the language,
 * e.g. "" (home), "/services" or "/work/navia": English has no prefix, Italian gets "/it".
 */
export const pageHref = (locale: Locale, path = "") =>
  locale === defaultLocale ? path || "/" : `/${locale}${path}`;

/** The pages besides home, shared by the nav, footer, sitemap and next.config rewrites. */
export const pages = ["/work", "/services", "/about", "/contact"] as const;

export const otherLocale = (locale: Locale): Locale => (locale === "en" ? "it" : "en");
