import "server-only";
import type { Metadata } from "next";
import { SITE_URL } from "@/constants";
import { getDictionary } from "./dictionaries";
import { LOCALES, LOCALE_PATH, OG_LOCALE, languageAlternates, localeUrl, type Locale } from "./locales";

const SHARE_IMAGE = "/preview.jpg";

/** Head tags of one language version: title, description, canonical, hreflang, Open Graph and Twitter. */
export function buildMetadata(lang: Locale): Metadata {
  const { meta } = getDictionary(lang);

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: meta.title,
      template: "%s | Lucas Paris",
    },
    description: meta.description,
    keywords: meta.keywords,
    authors: [{ name: "Lucas Paris" }],
    alternates: {
      canonical: LOCALE_PATH[lang],
      languages: languageAlternates(),
    },
    openGraph: {
      title: meta.title,
      description: meta.shareDescription,
      url: LOCALE_PATH[lang],
      siteName: "Lucas Paris",
      images: [
        {
          url: SHARE_IMAGE,
          width: 1200,
          height: 630,
          alt: meta.imageAlt,
        },
      ],
      locale: OG_LOCALE[lang],
      alternateLocale: LOCALES.filter((other) => other !== lang).map((other) => OG_LOCALE[other]),
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.shareDescription,
      images: [SHARE_IMAGE],
    },
  };
}

const linkedinProfile = process.env.NEXT_PUBLIC_LINKEDIN_PROFILE;

/** schema.org Person, with the job title in the page's language. */
export function buildPersonJsonLd(lang: Locale) {
  const { meta } = getDictionary(lang);

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Lucas Paris",
    jobTitle: meta.jobTitle,
    url: localeUrl(lang),
    image: `${SITE_URL}${SHARE_IMAGE}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Cianorte",
      addressRegion: "PR",
      addressCountry: "BR",
    },
    ...(linkedinProfile ? { sameAs: [linkedinProfile] } : {}),
  };
}
