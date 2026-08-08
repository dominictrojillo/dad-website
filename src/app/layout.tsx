import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { StructuredData } from "@/components/StructuredData";
import { site } from "@/content/site";

import "./globals.css";

/**
 * Fraunces carries the brand voice. The SOFT and WONK axes are what keep it
 * from reading like a generic high-contrast serif — a little rounding and a
 * little irregularity make it feel handmade rather than corporate.
 */
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["SOFT", "WONK", "opsz"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: `${site.owner.name} beside a whole lechon — ${site.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    images: ["/og.jpg"],
  },
  // Until the real contact details are published this site stays out of search
  // results. A placeholder phone number that gets indexed can linger in Google
  // long after the page itself is corrected.
  robots: site.isLaunched
    ? { index: true, follow: true }
    : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#0f0d0b",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        {/* Keyboard users land here first; it stays hidden until focused. */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ember focus:px-5 focus:py-3 focus:font-medium focus:text-char"
        >
          Skip to content
        </a>

        <StructuredData />

        <Header />
        <main id="main">{children}</main>
        <Footer />

        {/* Phone-only sticky call/text bar. Most orders for a business like
            this arrive by text, so the fastest path to Don is always on
            screen. Padding for it is applied inside the Footer. */}
        <MobileActionBar />
      </body>
    </html>
  );
}
