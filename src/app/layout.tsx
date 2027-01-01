import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Noto_Sans_Devanagari,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/site-config";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyMobileBar } from "@/components/StickyMobileBar";
import { CookieConsent } from "@/components/CookieConsent";
import { StructuredData } from "@/components/StructuredData";
import { PageLoader } from "@/components/PageLoader";
import { DesignerCursor } from "@/components/DesignerCursor";
import { MotionShell } from "@/components/MotionShell";
import { LanguageProvider } from "@/components/LanguageProvider";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-devanagari",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FAF8F5",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: "Dheera | Dream Home Interiors in ₹4 Lakhs · Pune & PCMC",
    template: "%s | Dheera Interiors Pune",
  },
  description:
    "Make your dream home in ₹4 Lakhs! Turnkey Pune & PCMC interiors co-founded by PCCOE Civil Engineers. Before vs After library, custom package builder & dedicated execution team.",
  keywords: [
    "interior design Pune",
    "home interiors PCMC",
    "2BHK interior cost Pune",
    "3BHK interior design Baner",
    "modular kitchen Wakad",
    "turnkey interior designers Pune",
    "warm minimalist interiors India",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.siteUrl,
    siteName: "Dheera Interiors",
    title: "Dheera | Thoughtful Turnkey Home Interiors in Pune & PCMC",
    description:
      "Turnkey 2BHK/3BHK home interiors, modular kitchens, wardrobes & 3D design across Baner, Wakad, Hinjewadi, Kothrud, Viman Nagar, Kharadi, Ravet & PCMC.",
    images: [
      {
        url: "/images/hero.jpg",
        width: 1344,
        height: 756,
        alt: "Dheera warm minimalist living and dining room concept in Pune",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dheera | Turnkey Home Interiors in Pune & PCMC",
    description:
      "Warm minimalist 2BHK/3BHK interiors, modular kitchens & transparent cost estimates across Pune & Pimpri-Chinchwad.",
    images: ["/images/hero.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable} ${notoDevanagari.variable}`}
    >
      <head>
        <StructuredData />
      </head>
      <body className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] antialiased">
        <LanguageProvider>
          <MotionShell />
          <PageLoader />
          <DesignerCursor />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[var(--color-sage)] focus:px-4 focus:py-2 focus:text-sm focus:text-[var(--color-bg)]"
          >
            Skip to main content
          </a>
          <Header />
          <main id="main-content">{children}</main>
          <Footer />
          <StickyMobileBar />
          <CookieConsent />
        </LanguageProvider>
      </body>
    </html>
  );
}
