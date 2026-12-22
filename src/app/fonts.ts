import { Geist, Geist_Mono } from "next/font/google";

// Shared by every root layout, so the fonts are declared once.
export const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
export const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
