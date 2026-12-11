import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { Suspense } from "react";
import { Header } from "./components/header";
import { SiteFooter } from "./components/site-footer";
import { ScrollReveal } from "./components/home-interactions";
import { GoogleTagManager } from "./components/google-tag-manager";
import { PageTracking } from "./components/page-tracking";
import { StructuredData } from "./components/structured-data";
import { absoluteUrl, noIndex, siteName, siteUrl, socialLinks } from "./lib/site";
import { tagManagerId } from "./lib/tracking-config";
import "./globals.css";
import "./inner-pages.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteName,
  description:
    "Websites, marketing, content, tendering and capability work for ambitious New Zealand businesses.",
  applicationName: "GMFB",
  authors: [{ name: "GMFB", url: siteUrl }],
  creator: "GMFB", publisher: "GMFB",
  referrer: "strict-origin-when-cross-origin",
  robots: noIndex ? { index: false, follow: false } : { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  ...(process.env.GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } } : {}),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-NZ"
      className={`${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col"><GoogleTagManager /><StructuredData data={[
        { "@context": "https://schema.org", "@type": "Organization", "@id": absoluteUrl("/#organization"), name: "GMFB", legalName: "GMFB Ltd", url: siteUrl, logo: absoluteUrl("/assets/gmfb-logo.png"), email: "info@gmfb.co.nz", telephone: "+64-21-249-2619", address: { "@type": "PostalAddress", addressLocality: "Auckland", addressCountry: "NZ" }, areaServed: { "@type": "Country", name: "New Zealand" }, sameAs: socialLinks },
        { "@context": "https://schema.org", "@type": "WebSite", "@id": absoluteUrl("/#website"), name: siteName, url: siteUrl, inLanguage: "en-NZ", publisher: { "@id": absoluteUrl("/#organization") } },
      ]} /><Suspense><Header /><ScrollReveal /><PageTracking enabled={Boolean(tagManagerId())} /></Suspense>{children}<SiteFooter /></body>
    </html>
  );
}
