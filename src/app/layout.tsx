import type { Metadata } from "next";
import { Suspense } from "react";
import { Bodoni_Moda, Manrope } from "next/font/google";
import { CookieConsentBanner } from "@/components/CookieConsentBanner";
import { CurrentYear } from "@/components/CurrentYear";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Navbar } from "@/components/Navbar";
import { RouteTransition } from "@/components/RouteTransition";
import { UiOverlayProvider } from "@/components/UiOverlayContext";
import {
  buildOrganizationJsonLd,
  buildWebSiteJsonLd,
  getResolvedSiteUrl,
} from "@/lib/jsonld";
import "./globals.css";

const bodoniModa = Bodoni_Moda({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getResolvedSiteUrl()),
  title: {
    default: "Akwelora Couture — African Heritage. Global Elegance.",
    template: "%s | Akwelora Couture",
  },
  description:
    "Luxury bespoke fashion house in Lagos, Nigeria, crafting bespoke traditional African and contemporary Western outfits.",
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "/",
    siteName: "Akwelora Couture",
    images: [
      {
        url: "/images/og/og-default.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Akwelora Couture — Ivory hand-embroidered agbada in our Lagos atelier",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/og/og-default.jpg"],
  },
};

const themeInitScript = `(function(){try{var t=localStorage.getItem('akwelora-theme');var d=t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d);}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-NG"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${bodoniModa.variable} ${manrope.variable} h-full`}
    >
      <head>
        <link
          rel="preload"
          as="image"
          href="/images/hero-poster.jpg"
          fetchPriority="high"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <JsonLd data={buildOrganizationJsonLd()} />
        <JsonLd data={buildWebSiteJsonLd()} />
      </head>
      <body className="min-h-full flex flex-col bg-surface text-ink font-sans">
        <a href="#content" className="skip-link">
          Skip to main content
        </a>
        <UiOverlayProvider>
          <Suspense fallback={null}>
            <Navbar />
          </Suspense>
          <main id="content" className="flex-1 flex flex-col">
            <RouteTransition>{children}</RouteTransition>
          </main>
          <Footer
            yearNode={
              <Suspense fallback="2026">
                <CurrentYear />
              </Suspense>
            }
          />
          <FloatingWhatsApp />
          <CookieConsentBanner />
        </UiOverlayProvider>
      </body>
    </html>
  );
}
