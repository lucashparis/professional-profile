import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import { ThemeProvider } from "@/components/theme-provider";
import { Button } from "@/components/ui/button";
import { geistMono, geistSans } from "./fonts";

export const metadata: Metadata = {
  title: "Página não encontrada | Lucas Paris",
};

/** 404 for any URL outside "/" and "/en". It bypasses the root layouts, so it renders a full document. */
export default function GlobalNotFound() {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <main className="min-h-screen flex flex-col items-center justify-center gap-4 px-4 text-center">
            <p className="text-6xl font-bold text-primary">404</p>
            <h1 className="text-2xl font-semibold">Página não encontrada</h1>
            <p lang="en">Page not found.</p>
            <div className="flex flex-wrap justify-center gap-3 mt-2">
              <Button asChild>
                <Link href="/">Voltar ao início</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/en" lang="en" hrefLang="en">
                  Go to the home page
                </Link>
              </Button>
            </div>
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
