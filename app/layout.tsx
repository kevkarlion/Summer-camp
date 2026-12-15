import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Montserrat } from "next/font/google";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { siteConfig } from "@/lib/site";
import "./globals.css";
import "@/components/site/site.css";
import "@/components/site/site-brand.css";
import "@/components/site/site-responsive.css";
import "@/components/site/site-sections.css";
import "@/components/site/site-footer.css";
import "@/components/site/site-header.css";

const brandFont = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700", "800"],
  variable: "--font-brand",
  display: "swap",
  preload: true,
});

const homeDisplay = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-home-display",
  // "optional" never swaps the face after the first paint: WebKit keeps the
  // fallback for that page load instead of re-painting the hero headline in
  // the middle of the busiest moment. The file is preloaded, so the brand face
  // is normally there before the first paint.
  display: "optional",
  preload: true,
  adjustFontFallback: true,
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#2c6449",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: "Summer camp de inmersión en inglés y aventura en Villa La Angostura, Patagonia Argentina.",
  applicationName: siteConfig.name,
  category: "education",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: "Summer camp de inmersión en inglés y aventura en Villa La Angostura, Patagonia Argentina.",
    images: [{ url: "/og/summer-camp-2027.png", width: 1200, height: 630, alt: siteConfig.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: "Summer camp de inmersión en inglés y aventura en Villa La Angostura, Patagonia Argentina.",
    images: ["/og/summer-camp-2027.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [{ url: "/logo-navbar.png", type: "image/png" }],
    shortcut: "/logo-navbar.png",
  },
  other: {
    "mobile-web-app-capable": "yes",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
    "apple-mobile-web-app-title": "Patagonia Summer Camp 2027",
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${brandFont.variable} ${homeDisplay.variable}`}>
        <SmoothScrollProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
