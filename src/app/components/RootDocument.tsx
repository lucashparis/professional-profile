import "../globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { HTML_LANG, type Locale } from "@/i18n/locales";
import { buildPersonJsonLd } from "@/i18n/metadata";
import { geistMono, geistSans } from "../fonts";

/** `<html>` and `<body>` shared by the root layout of each language. */
export default function RootDocument({ lang, children }: { lang: Locale; children: React.ReactNode }) {
  return (
    // data-scroll-behavior: let Next.js turn off the CSS smooth scroll while it restores positions.
    <html lang={HTML_LANG[lang]} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <script
          type="application/ld+json"
          // Escape "<" so the JSON can never close the script tag.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildPersonJsonLd(lang)).replace(/</g, "\\u003c") }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
