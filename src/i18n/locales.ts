import { SITE_URL } from "@/constants";

/** Languages the profile is published in. Portuguese is the default and lives at "/". */
export const LOCALES = ["pt", "en"] as const;
export type Locale = (typeof LOCALES)[number];

/** Path of each language version of the page. */
export const LOCALE_PATH: Record<Locale, string> = { pt: "/", en: "/en" };

/** BCP 47 tag, for `<html lang>` and hreflang. */
export const HTML_LANG: Record<Locale, string> = { pt: "pt-BR", en: "en" };

/** Open Graph locale (language_TERRITORY). */
export const OG_LOCALE: Record<Locale, string> = { pt: "pt_BR", en: "en_US" };

export const isLocale = (value: unknown): value is Locale =>
    typeof value === "string" && (LOCALES as readonly string[]).includes(value);

/** Absolute URL of a language version, without a trailing slash on the root. */
export const localeUrl = (lang: Locale) =>
    lang === "pt" ? SITE_URL : `${SITE_URL}${LOCALE_PATH[lang]}`;

/** hreflang map shared by the page metadata and the sitemap; x-default is the Portuguese root. */
export const languageAlternates = (): Record<string, string> => ({
    ...Object.fromEntries(LOCALES.map((lang) => [HTML_LANG[lang], localeUrl(lang)])),
    "x-default": localeUrl("pt"),
});
