// Languages: English lives at "/", Italian at "/it".
import { en, type Dictionary } from "@/content/i18n/en";
import { it } from "@/content/i18n/it";

export const locales = ["en", "it"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

const dictionaries: Record<Locale, Dictionary> = { en, it };

export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];

/** The page address for a language: "/" for English, "/it" for Italian. */
export const localePath = (locale: Locale) => (locale === defaultLocale ? "/" : `/${locale}`);

export const otherLocale = (locale: Locale): Locale => (locale === "en" ? "it" : "en");
