import type { MetadataRoute } from "next";
import { LOCALES, languageAlternates, localeUrl } from "@/i18n/locales";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = languageAlternates();

  return LOCALES.map((lang) => ({
    url: localeUrl(lang),
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 1,
    alternates: { languages },
  }));
}
