import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StickyBookingBar } from "@/components/layout/StickyBookingBar";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { BRAND, SITE_URL } from "@/data/brand";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BRAND.fullName} — ZyraForge Portfolio Demo`,
    template: `%s | ${BRAND.name} (Demo)`,
  },
  description: BRAND.disclosure,
  // Restrict fictional booking/demo resort pages from misleading real searchers.
  // The /portfolio-case-study/ route explicitly overrides robots to allow indexing when published.
  robots: {
    index: false,
    follow: false,
  },
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: BRAND.fullName,
    title: `${BRAND.fullName} — ZyraForge Portfolio Demo`,
    description: BRAND.disclosure,
    url: `${SITE_URL}/`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.fullName} — ZyraForge Portfolio Demo`,
    description: BRAND.disclosure,
  },
};

export const viewport: Viewport = {
  themeColor: "#0E2A32",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="min-h-screen flex flex-col bg-alabaster text-ink font-sans">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <MotionProvider>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <StickyBookingBar />
        </MotionProvider>
      </body>
    </html>
  );
}

