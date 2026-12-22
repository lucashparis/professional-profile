import { SITE_URL } from "@/constants";

export const LOCALES = ["pt", "en"] as const;
export type Locale = (typeof LOCALES)[number];

export const LOCALE_PATH: Record<Locale, string> = { pt: "/", en: "/en" };

export const HTML_LANG: Record<Locale, string> = { pt: "pt-BR", en: "en" };

export const OG_LOCALE: Record<Locale, string> = { pt: "pt_BR", en: "en_US" };

export const isLocale = (value: unknown): value is Locale =>
    typeof value === "string" && (LOCALES as readonly string[]).includes(value);

export const localeUrl = (lang: Locale) =>
    lang === "pt" ? SITE_URL : `${SITE_URL}${LOCALE_PATH[lang]}`;

export const languageAlternates = (): Record<string, string> => ({
    ...Object.fromEntries(LOCALES.map((lang) => [HTML_LANG[lang], localeUrl(lang)])),
    "x-default": localeUrl("pt"),
});
