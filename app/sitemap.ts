import type { MetadataRoute } from "next";
import { getBlogPosts } from "./lib/blog";
import { absoluteUrl, noIndex, staticPages } from "./lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (noIndex) return [];
  const posts = await getBlogPosts();
  return [
    ...staticPages.map(path => ({ url: absoluteUrl(path) })),
    ...posts.filter(post => !post.seo?.noIndex).map(post => ({ url: absoluteUrl(`/blog/${post.slug}`), ...(post.updatedAt || post.publishedAt ? { lastModified: post.updatedAt || post.publishedAt } : {}) })),
  ];
}
