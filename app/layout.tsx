import type { Metadata } from "next";
import { Inter, Cinzel, Spectral, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { I18nProvider } from "@/lib/i18n/context";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Engraved small-caps serif for display type -- headlines, nav wordmark,
// section labels -- echoing the game's own logo and UI lettering.
const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

// Warmer body serif for lede copy and the parchment-style notes, kept
// separate from the UI sans so flavor text reads differently from data.
const spectral = Spectral({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-spectral",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "POE 2 Currency Tracker",
  description: "Live Path of Exile 2 currency prices, converter and price history — bilingual FR/EN.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`h-full antialiased ${inter.variable} ${cinzel.variable} ${spectral.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-full flex flex-col">
        <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
          <filter id="site-grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" result="noise" />
            <feColorMatrix in="noise" type="matrix" values="0 0 0 0 1  0 0 0 0 0.9  0 0 0 0 0.7  0 0 0 0.6 0" />
          </filter>
        </svg>
        <svg className="grain-overlay" width="100%" height="100%" aria-hidden="true">
          <rect width="100%" height="100%" filter="url(#site-grain)" />
        </svg>
        <I18nProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </I18nProvider>
      </body>
    </html>
  );
}
