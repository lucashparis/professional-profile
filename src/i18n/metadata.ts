import type { Metadata } from "next";
import { SITE_URL } from "@/constants";

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Lucas Paris | Desenvolvedor Fullstack",
    template: "%s | Lucas Paris",
  },
  description: "Sou Lucas Paris, desenvolvedor fullstack sênior em Cianorte-PR. Crio soluções escaláveis e eficientes para web",
  keywords: [
    "Desenvolvedor Fullstack",
    "Desenvolvedor Frontend",
    "Desenvolvedor Backend",
    "Desenvolvedor React",
    "Desenvolvedor Next.js",
    "Desenvolvedor Node.js",
    "Desenvolvedor Cianorte",
    "Software escalável",
    "Lucas Paris JavaScript",
    "Lucas Paris TypeScript",
    "Cianorte",
  ],
  authors: [{ name: "Lucas Paris" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Lucas Paris | Desenvolvedor Fullstack",
    description: "Portfólio profissional de Lucas Paris, desenvolvedor fullstack sênior em Cianorte-PR.",
    url: "/",
    siteName: "Lucas Paris",
    images: [
      {
        url: "/preview.jpg",
        width: 1200,
        height: 630,
        alt: "Lucas Paris - Desenvolvedor Fullstack",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lucas Paris | Desenvolvedor Fullstack",
    description: "Portfólio profissional de Lucas Paris, desenvolvedor fullstack sênior em Cianorte-PR.",
    images: ["/preview.jpg"],
  },
};

const linkedinProfile = process.env.NEXT_PUBLIC_LINKEDIN_PROFILE;

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Lucas Paris",
  jobTitle: "Desenvolvedor Fullstack",
  url: SITE_URL,
  image: `${SITE_URL}/preview.jpg`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Cianorte",
    addressRegion: "PR",
    addressCountry: "BR",
  },
  ...(linkedinProfile ? { sameAs: [linkedinProfile] } : {}),
};
