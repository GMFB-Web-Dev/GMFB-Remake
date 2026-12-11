import type { ArticleBlock } from "./article-content";

export const BLOG_CACHE_TAG = "gmfb-blog";
export const BLOG_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export type ArticleSummary = {
  slug: string; title: string; prefix: string; accent: string; category: string;
  filter: string; copy: string; image: string; imageAlt?: string; service: string;
};
export type BlogPost = ArticleSummary & {
  content: ArticleBlock[]; previousSlugs?: string[]; publishedAt?: string; updatedAt?: string;
  author?: { name: string; url?: string }; seo?: { title?: string; description?: string; noIndex?: boolean };
};
export type PayloadBlogConfig = { url: string; tenantId: string; token: string; imageOrigins: string[] };
type Data = Record<string, unknown>;
const services = ["service-websites", "service-digital", "service-leads", "service-sales", "service-tendering", "service-strategy"];

function object(value: unknown): Data {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("Invalid Payload blog response.");
  return value as Data;
}
function text(value: unknown, max = 500, empty = false): string {
  if (typeof value !== "string" || (!empty && !value.trim()) || value.length > max) throw new Error("Invalid Payload blog text.");
  return value;
}
export function validBlogSlug(value: unknown): value is string {
  return typeof value === "string" && value.length <= 180 && BLOG_SLUG.test(value);
}
function date(value: unknown) {
  if (value === undefined || value === null || value === "") return undefined;
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}T/.test(value) || !Number.isFinite(Date.parse(value))) throw new Error("Invalid Payload blog date.");
  return new Date(value).toISOString();
}
function imageUrl(value: unknown, origins: string[]) {
  const path = text(value, 2000);
  if (path.startsWith("/") && !path.startsWith("//") && !path.includes("\\") && !path.includes("..")) return path;
  const url = new URL(path);
  if (url.protocol !== "https:" || !origins.includes(url.origin) || url.username || url.password) throw new Error("Unapproved Payload media origin.");
  return url.href;
}
function blocks(value: unknown): ArticleBlock[] {
  if (!Array.isArray(value) || !value.length || value.length > 1000) throw new Error("Invalid Payload blog content.");
  return value.map(input => {
    const item = object(input);
    if (item.type === "paragraph") return { type: "paragraph", text: text(item.text, 20000) };
    if (item.type === "heading" && (item.level === 2 || item.level === 3)) return { type: "heading", level: item.level, text: text(item.text, 500) };
    if (item.type === "list" && Array.isArray(item.items) && item.items.length <= 200) {
      return { type: "list", items: item.items.map(input => {
        const entry = object(input);
        const children = entry.children;
        if (children !== undefined && (!Array.isArray(children) || children.length > 100)) throw new Error("Invalid Payload blog list.");
        return { text: text(entry.text, 10000), ...(Array.isArray(children) ? { children: children.map(child => text(child, 10000)) } : {}) };
      }) };
    }
    throw new Error("Unsupported Payload blog content block.");
  });
}

export function parsePayloadPost(input: unknown, config: PayloadBlogConfig, now = Date.now()): BlogPost | null {
  const item = object(input);
  if (String(item.tenantId) !== config.tenantId) throw new Error("Payload returned a different tenant.");
  if (item.status !== "published") return null;
  const publishedAt = date(item.publishedAt);
  if (publishedAt && Date.parse(publishedAt) > now) return null;
  if (!validBlogSlug(item.slug)) throw new Error("Invalid Payload blog slug.");
  if (!services.includes(String(item.service)) || !["Marketing", "Websites", "Sales"].includes(String(item.filter))) throw new Error("Invalid Payload blog classification.");
  const previousSlugs = item.previousSlugs ?? [];
  if (!Array.isArray(previousSlugs) || previousSlugs.some(slug => !validBlogSlug(slug))) throw new Error("Invalid previous blog slug.");
  const seo = item.seo ? object(item.seo) : {};
  const author = item.author ? object(item.author) : undefined;
  if (author?.url && !/^https:\/\//.test(text(author.url, 2000))) throw new Error("Invalid author URL.");
  return {
    slug: item.slug, title: text(item.title, 300), prefix: text(item.prefix, 300), accent: text(item.accent, 300, true),
    category: text(item.category, 100), filter: String(item.filter), copy: text(item.copy, 3000),
    image: imageUrl(item.image, config.imageOrigins), imageAlt: text(item.imageAlt ?? item.title, 500), service: String(item.service),
    content: blocks(item.content), previousSlugs, publishedAt, updatedAt: date(item.updatedAt),
    author: author ? { name: text(author.name, 200), ...(author.url ? { url: String(author.url) } : {}) } : undefined,
    seo: { ...(seo.title ? { title: text(seo.title, 300) } : {}), ...(seo.description ? { description: text(seo.description, 1000) } : {}), noIndex: seo.noIndex === true },
  };
}

export async function fetchPayloadPosts(config: PayloadBlogConfig, fetcher: typeof fetch = fetch): Promise<BlogPost[]> {
  const posts: BlogPost[] = [];
  for (let page = 1; page <= 100; page++) {
    const url = new URL(config.url);
    url.searchParams.set("tenantId", config.tenantId);
    url.searchParams.set("page", String(page));
    url.searchParams.set("limit", "100");
    const response = await fetcher(url, { headers: { Authorization: `Bearer ${config.token}`, Accept: "application/json" }, cache: "no-store", signal: AbortSignal.timeout(10000) });
    if (!response.ok) throw new Error(`Payload blog request failed (${response.status}).`);
    const data = object(await response.json());
    if (String(data.tenantId) !== config.tenantId || !Array.isArray(data.docs) || typeof data.hasNextPage !== "boolean") throw new Error("Invalid Payload blog page.");
    for (const input of data.docs) {
      const post = parsePayloadPost(input, config);
      if (post) posts.push(post);
    }
    if (!data.hasNextPage) {
      const slugs = new Set<string>();
      for (const post of posts) {
        for (const slug of [post.slug, ...(post.previousSlugs ?? [])]) {
          if (slugs.has(slug)) throw new Error("Duplicate or conflicting Payload blog slug.");
          slugs.add(slug);
        }
      }
      return posts;
    }
    if (data.nextPage !== page + 1) throw new Error("Invalid Payload pagination.");
  }
  throw new Error("Payload blog pagination exceeded its safety limit.");
}
