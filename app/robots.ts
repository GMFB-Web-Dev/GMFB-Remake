import type { MetadataRoute } from "next";
import { absoluteUrl, noIndex, siteUrl } from "./lib/site";

export default function robots(): MetadataRoute.Robots {
  return noIndex
    ? { rules: { userAgent: "*", disallow: "/" } }
    : { rules: { userAgent: "*", allow: "/", disallow: ["/api/"] }, sitemap: absoluteUrl("/sitemap.xml"), host: siteUrl };
}
