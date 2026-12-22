import type { MetadataRoute } from "next";
import { BRAND_COLOR } from "@/lib/monogram";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Lucas Paris | Desenvolvedor Fullstack",
    short_name: "Lucas Paris",
    description: "Portfólio profissional de Lucas Paris, desenvolvedor fullstack sênior em Cianorte-PR.",
    lang: "pt-BR",
    start_url: "/",
    display: "standalone",
    // Light theme background (--background) and the brand color.
    background_color: "#f4f4f5",
    theme_color: BRAND_COLOR,
    icons: [
      { src: "/icon/192", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon/512", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon/192", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/icon/512", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
