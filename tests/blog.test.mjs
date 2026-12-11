import { test, afterEach } from "node:test";
import assert from "node:assert/strict";
import { fetchPayloadPosts, parsePayloadPost } from "../app/lib/blog-contract.ts";
import { isBlogWebhook, isWebhookAuthorized } from "../app/lib/blog-webhook.ts";
import { tagManagerId } from "../app/lib/tracking-config.ts";

const config = { url: "https://cms.example.com/api/gmfb-blog", tenantId: "gmfb-test", token: "test-read-token", imageOrigins: ["https://cms.example.com", "https://gmfb.co.nz"] };
const post = (overrides = {}) => ({ tenantId: config.tenantId, status: "published", slug: "example-post", title: "Example post", prefix: "Example", accent: "post.", category: "Websites", filter: "Websites", copy: "Summary.", image: "https://cms.example.com/api/media/file/image.jpg", service: "service-websites", content: [{ type: "paragraph", text: "Article body." }], ...overrides });

test("published tenant content keeps the existing display fields and treats body text as text", () => {
  const data = parsePayloadPost(post({ content: [{ type: "paragraph", text: '</script><script>alert("x")</script>' }] }), config);
  assert.equal(data.slug, "example-post");
  assert.equal(data.content[0].text, '</script><script>alert("x")</script>');
});
test("drafts and future publications are excluded", () => {
  assert.equal(parsePayloadPost(post({ status: "draft" }), config), null);
  assert.equal(parsePayloadPost(post({ publishedAt: "2099-01-01T00:00:00Z" }), config), null);
});
test("cross-tenant content, unsafe media, path injection and unsupported HTML are rejected", () => {
  for (const patch of [{ tenantId: "other" }, { image: "https://unapproved.example/image.jpg" }, { image: "javascript:alert(1)" }, { slug: "../admin" }, { content: [{ type: "html", html: "<script>" }] }, { filter: "unknown" }, { publishedAt: "yesterday" }]) {
    assert.throws(() => parsePayloadPost(post(patch), config));
  }
});
test("CMS reads authenticate, paginate completely and do not cache a second fetch layer", async () => {
  const requests = [];
  const posts = await fetchPayloadPosts(config, async (url, init) => {
    requests.push({ url, init });
    const page = Number(url.searchParams.get("page"));
    return Response.json({ tenantId: config.tenantId, docs: [post({ slug: `post-${page}` })], hasNextPage: page === 1, nextPage: page === 1 ? 2 : null });
  });
  assert.deepEqual(posts.map(post => post.slug), ["post-1", "post-2"]);
  assert.equal(requests[0].init.headers.Authorization, "Bearer test-read-token");
  assert.equal(requests[0].init.cache, "no-store");
  assert.equal(requests[0].url.searchParams.get("tenantId"), "gmfb-test");
});
test("empty CMS is authoritative; failures, bad pagination and duplicate aliases cannot revive local posts", async () => {
  const response = data => async () => Response.json(data);
  const page = { tenantId: config.tenantId, docs: [], hasNextPage: false };
  assert.deepEqual(await fetchPayloadPosts(config, response(page)), []);
  await assert.rejects(fetchPayloadPosts(config, async () => new Response("Unavailable", { status: 503 })));
  await assert.rejects(fetchPayloadPosts(config, response({ ...page, tenantId: "other" })));
  await assert.rejects(fetchPayloadPosts(config, response({ ...page, hasNextPage: true, nextPage: 1 })));
  await assert.rejects(fetchPayloadPosts(config, response({ ...page, docs: [post(), post({ slug: "another", previousSlugs: ["example-post"] })] })));
});
test("webhook requires a separate strong bearer secret and an exact tenant-scoped event", () => {
  const secret = "test-only-revalidation-secret-123456789";
  assert.equal(isWebhookAuthorized(`Bearer ${secret}`, secret), true);
  for (const header of [null, "Bearer wrong", `Basic ${secret}`]) assert.equal(isWebhookAuthorized(header, secret), false);
  assert.equal(isWebhookAuthorized("Bearer short", "short"), false);
  assert.equal(isBlogWebhook({ tenantId: "gmfb-test", event: "update", slug: "new-name", previousSlug: "old-name" }, "gmfb-test"), true);
  for (const patch of [{ tenantId: "other" }, { slug: "../" }, { event: "arbitrary-path" }]) assert.equal(isBlogWebhook({ tenantId: "gmfb-test", event: "delete", slug: "valid-post", ...patch }, "gmfb-test"), false);
});

const previous = { VERCEL_ENV: process.env.VERCEL_ENV, SITE_NOINDEX: process.env.SITE_NOINDEX, NEXT_PUBLIC_GTM_ID: process.env.NEXT_PUBLIC_GTM_ID };
afterEach(() => { for (const [key, value] of Object.entries(previous)) { if (value === undefined) delete process.env[key]; else process.env[key] = value; } });
test("GTM uses the supplied container and is disabled on preview/staging", () => {
  delete process.env.VERCEL_ENV; delete process.env.SITE_NOINDEX; delete process.env.NEXT_PUBLIC_GTM_ID;
  assert.equal(tagManagerId(), "GTM-WMCKDQ6Z");
  process.env.VERCEL_ENV = "preview";
  assert.equal(tagManagerId(), null);
  delete process.env.VERCEL_ENV; process.env.SITE_NOINDEX = "true";
  assert.equal(tagManagerId(), null);
  delete process.env.SITE_NOINDEX; process.env.NEXT_PUBLIC_GTM_ID = "invalid<script>";
  assert.equal(tagManagerId(), null);
});
