import { cacheLife, cacheTag } from "next/cache";
import { articles } from "./articles";
import { articleContent } from "./article-content";
import { BLOG_CACHE_TAG, fetchPayloadPosts, type BlogPost, type PayloadBlogConfig } from "./blog-contract";
import { siteUrl } from "./site";

function payloadConfig(): PayloadBlogConfig | null {
  const url = process.env.PAYLOAD_BLOG_API_URL?.trim();
  const tenantId = process.env.PAYLOAD_TENANT_ID?.trim();
  const token = process.env.PAYLOAD_BLOG_READ_TOKEN?.trim();
  if (!url && !tenantId && !token) return null;
  if (!url || !tenantId || !token) throw new Error("Configure all three Payload blog environment variables together.");
  const endpoint = new URL(url);
  if ((endpoint.protocol !== "https:" && !(endpoint.protocol === "http:" && ["localhost", "127.0.0.1"].includes(endpoint.hostname))) || endpoint.username || endpoint.password || endpoint.search || endpoint.hash) throw new Error("Invalid Payload blog API URL.");
  return { url, tenantId, token, imageOrigins: [siteUrl, endpoint.origin, ...(process.env.PAYLOAD_MEDIA_ORIGIN ? [new URL(process.env.PAYLOAD_MEDIA_ORIGIN).origin] : [])] };
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  "use cache";
  cacheLife({ stale: 30, revalidate: 300, expire: 3600 });
  cacheTag(BLOG_CACHE_TAG);
  const config = payloadConfig();
  // Once connected, Payload is authoritative: empty/deleted posts never fall back.
  if (config) return fetchPayloadPosts(config);
  return articles.map(article => ({ ...article, imageAlt: article.title, content: articleContent[article.slug] ?? [] }));
}
