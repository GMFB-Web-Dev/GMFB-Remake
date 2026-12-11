import type { Metadata } from "next";

const configuredUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://gmfb.co.nz");
if (configuredUrl.protocol !== "https:" || configuredUrl.pathname !== "/" || configuredUrl.search || configuredUrl.hash) {
  throw new Error("NEXT_PUBLIC_SITE_URL must be the canonical HTTPS site origin.");
}

export const siteUrl = configuredUrl.origin;
export const siteName = "GMFB — Great Marketing for Businesses";
export const noIndex = process.env.VERCEL_ENV === "preview" || process.env.SITE_NOINDEX === "true";
export const socialLinks = ["https://www.facebook.com/GMFB.ltd/", "https://www.instagram.com/gmfb.ltd/", "https://www.linkedin.com/company/gmfb/home/"];
export const staticPages = ["/", "/about-us", "/services", "/portfolio", "/contact-us", "/blog", "/careers", "/privacy-policy"];

export function absoluteUrl(path: string) { return new URL(path, `${siteUrl}/`).href; }

export function pageMetadata({ title, description, path, image = "/opengraph-image", imageAlt = siteName }: {
  title: string; description: string; path: string; image?: string; imageAlt?: string;
}): Metadata {
  return {
    title, description, alternates: { canonical: absoluteUrl(path) },
    openGraph: { type: "website", locale: "en_NZ", siteName, title, description, url: absoluteUrl(path), images: [{ url: absoluteUrl(image), alt: imageAlt }] },
    twitter: { card: "summary_large_image", title, description, images: [absoluteUrl(image)] },
  };
}
