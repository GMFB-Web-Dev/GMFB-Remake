import assert from "node:assert/strict";
import { createServer } from "node:http";
import { spawn } from "node:child_process";
import { readFile, writeFile } from "node:fs/promises";
import { setTimeout as delay } from "node:timers/promises";

// Uses only synthetic credentials, a mock CMS on an ephemeral port, and the
// authorised site preview port 8080. Never sends email or edits a real CMS.
const tenantId = "gmfb-integration-test";
const secret = "synthetic-revalidation-secret-for-tests-123456";
const seed = JSON.parse(await readFile(new URL("../content/payload-blog-seed.json", import.meta.url)));
let posts = seed.posts.map(post => ({ ...post, tenantId }));
let cmsReads = 0;
const cms = createServer((request, response) => {
  const url = new URL(request.url, "http://127.0.0.1");
  if (url.pathname !== "/api/gmfb-blog" || request.headers.authorization !== "Bearer synthetic-read-token" || url.searchParams.get("tenantId") !== tenantId) { response.writeHead(403).end(); return; }
  cmsReads++;
  response.writeHead(200, { "content-type": "application/json" });
  response.end(JSON.stringify({ tenantId, docs: posts, hasNextPage: false, nextPage: null }));
});
await new Promise(resolve => cms.listen(0, "127.0.0.1", resolve));
const cmsPort = cms.address().port;
const env = { ...process.env, PAYLOAD_BLOG_API_URL: `http://127.0.0.1:${cmsPort}/api/gmfb-blog`, PAYLOAD_TENANT_ID: tenantId, PAYLOAD_BLOG_READ_TOKEN: "synthetic-read-token", PAYLOAD_REVALIDATE_SECRET: secret };
delete env.PAYLOAD_MEDIA_ORIGIN;
let output = "";
let preview;
function start(args) {
  const child = spawn(process.execPath, ["node_modules/next/dist/bin/next", ...args], { env, stdio: ["ignore", "pipe", "pipe"] });
  child.stdout.on("data", data => { output += data; });
  child.stderr.on("data", data => { output += data; });
  return child;
}
const origin = "http://127.0.0.1:8080";
const get = path => fetch(`${origin}${path}`, { redirect: "manual" });
async function html(path) { const response = await get(path); assert.equal(response.status, 200, path); return response.text(); }
async function webhook(event, slug, extra = {}, token = secret) {
  return fetch(`${origin}/api/revalidate`, { method: "POST", headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" }, body: JSON.stringify({ tenantId, event, slug, ...extra }) });
}

try {
  const build = start(["build"]);
  assert.equal(await new Promise(resolve => build.on("exit", resolve)), 0, "CMS-configured production build");
  preview = start(["start", "--hostname", "127.0.0.1", "--port", "8080"]);
  let ready = false;
  for (let attempt = 0; attempt < 100; attempt++) {
    if (output.includes("EADDRINUSE")) throw new Error("Port 8080 is occupied; stop only your own preview and retry.");
    try { if ((await get("/blog")).ok) { ready = true; break; } } catch {}
    await delay(100);
  }
  assert.equal(ready, true, "preview ready");
  const initial = await html("/blog");
  assert.match(initial, /website-costing-jobs/);
  assert.match(initial, /rel="canonical" href="https:\/\/gmfb.co.nz\/blog"/);
  assert.match(await html("/robots.txt"), /Sitemap: https:\/\/gmfb.co.nz\/sitemap.xml/);
  assert.match(await html("/sitemap.xml"), /website-costing-jobs/);
  assert.match(await html("/blog/website-costing-jobs"), /BlogPosting/);
  assert.equal((await get("/opengraph-image")).headers.get("content-type"), "image/png");
  console.log("PASS: canonical URLs, robots, sitemap, social image, structured data and seed articles.");

  assert.equal((await webhook("update", "test-post", {}, "wrong")).status, 401);
  assert.equal((await webhook("update", "test-post", { tenantId: "another-tenant" })).status, 400);
  assert.equal((await webhook("update", "../admin")).status, 400);
  console.log("PASS: unauthorised, wrong-tenant and arbitrary-path webhooks rejected.");

  const created = { ...posts[0], slug: "brand-new-cms-post", title: "Brand new CMS article", prefix: "Brand new CMS", accent: "article.", copy: "A new CMS summary.", previousSlugs: [], content: [{ type: "paragraph", text: "NEW_CMS_BODY_MARKER" }] };
  posts.push(created);
  assert.equal((await webhook("publish", created.slug)).status, 200);
  assert.match(await html("/blog"), /brand-new-cms-post/);
  assert.match(await html(`/blog/${created.slug}`), /NEW_CMS_BODY_MARKER/);
  assert.match(await html("/sitemap.xml"), /brand-new-cms-post/);
  console.log("PASS: new post appears without rebuilding, including its previously unknown route and sitemap.");

  created.content = [{ type: "paragraph", text: "EDITED_CMS_BODY_MARKER" }];
  assert.equal((await webhook("update", created.slug)).status, 200);
  assert.match(await html(`/blog/${created.slug}`), /EDITED_CMS_BODY_MARKER/);
  created.previousSlugs = [created.slug]; created.slug = "renamed-cms-post";
  assert.equal((await webhook("update", created.slug, { previousSlug: created.previousSlugs[0] })).status, 200);
  const redirect = await get("/blog/brand-new-cms-post");
  assert.equal(redirect.status, 308);
  assert.equal(redirect.headers.get("location"), "/blog/renamed-cms-post");
  assert.match(await html(`/blog/${created.slug}`), /EDITED_CMS_BODY_MARKER/);
  console.log("PASS: body edits refresh and renamed slugs permanently redirect.");

  created.status = "draft";
  assert.equal((await webhook("unpublish", created.slug)).status, 200);
  assert.equal((await get(`/blog/${created.slug}`)).status, 404);
  assert.doesNotMatch(await html("/sitemap.xml"), /renamed-cms-post|brand-new-cms-post/);
  const deleted = posts.shift();
  assert.equal((await webhook("delete", deleted.slug)).status, 200);
  assert.equal((await get(`/blog/${deleted.slug}`)).status, 404);
  assert.doesNotMatch(await html("/blog"), new RegExp(deleted.slug));
  posts = [];
  assert.equal((await webhook("delete", created.slug)).status, 200);
  assert.doesNotMatch(await html("/sitemap.xml"), /<loc>https:\/\/gmfb.co.nz\/blog\//);
  const emptyBlog = (await html("/blog")).replace(/<!--[\s\S]*?-->/g, "");
  assert.match(emptyBlog, /0 articles shown/);
  assert.doesNotMatch(emptyBlog, /class="article-row"/);
  assert.ok(cmsReads >= 6);
  console.log("PASS: unpublishing, deletion and an empty tenant remove posts without local resurrection.");
  const stopped = new Promise(resolve => preview.on("exit", resolve));
  preview.kill("SIGTERM");
  await stopped;
  preview = undefined;
  const emptyBuild = start(["build"]);
  assert.equal(await new Promise(resolve => emptyBuild.on("exit", resolve)), 0, "an empty CMS tenant must also remain deployable");
  console.log("PASS: a fresh production build also succeeds after every CMS post is removed.");
  console.log("Payload/Vercel contract integration passed.");
} finally {
  preview?.kill("SIGTERM");
  cms.close();
  await writeFile("/tmp/gmfb-blog-integration.log", output);
}
