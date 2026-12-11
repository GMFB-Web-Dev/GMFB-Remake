import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { getBlogPosts } from "./lib/blog";
import { absoluteUrl, noIndex, staticPages } from "./lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (noIndex) return [];
  // Keep Vercel from serving a deployment-time XML artifact after CMS updates.
  // The underlying blog data remains cached and is expired by the webhook.
  await connection();
  const posts = await getBlogPosts();
  return [
    ...staticPages.map(path => ({ url: absoluteUrl(path) })),
    ...posts.filter(post => !post.seo?.noIndex).map(post => ({ url: absoluteUrl(`/blog/${post.slug}`), ...(post.updatedAt || post.publishedAt ? { lastModified: post.updatedAt || post.publishedAt } : {}) })),
  ];
}
