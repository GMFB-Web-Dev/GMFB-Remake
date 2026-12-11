You are working over SSH on my VPS, which already runs Payload CMS. Set up a **GMFB** tenant so I can add, edit, publish, unpublish and delete this website's blogs in Payload. The frontend is the Next.js project `GMFB-Web-Dev/GMFB-Remake`, deployed on Vercel with canonical domain `https://gmfb.co.nz`.

The frontend Codex has already implemented a tenant-scoped read adapter, existing-design article renderer, metadata/sitemap integration and an authenticated revalidation endpoint. Implement the contract below against the EXISTING Payload application. Do not create a second CMS or change unrelated tenants. Inspect the installed Payload version, current multi-tenant plugin/schema, auth, storage, jobs and deployment process first; use that application's conventions and official documentation for its installed version.

## 1. Tenant and editor access

- Reuse an existing matching GMFB tenant if present; otherwise create `name: GMFB`, `slug: gmfb`, website `https://gmfb.co.nz`. Return its exact persistent ID, normalised as a string.
- Configure blog and media access so GMFB editors can CRUD only their own tenant's records. Keep existing platform/super-admin access working and preserve all other tenants.
- Use the existing editor account/invitation workflow. If my intended editor identity isn't already known from the app, ask for it; don't invent an email/password or make a global admin account.
- Every post and upload belongs to the tenant. Enforce tenant ownership on the server for reads, writes, relationships and media selection. Scope slug uniqueness to the tenant, including previous-slug aliases.
- Create a separate high-entropy **read-only GMFB blog delivery token**, scoped to this tenant. It must not provide write/admin/draft access. Create a different random **revalidation secret**, at least 32 characters. Store both as server secrets, never in git, public CMS fields, URLs or logs.

## 2. Blog editor fields and seed migration

The JSON delivered to the frontend must contain these exact fields:

```ts
type BlogPost = {
  tenantId: string;
  status: 'published'; // public delivery endpoint omits drafts and future posts
  slug: string; // lowercase a-z, 0-9 and single hyphens; max 180 chars
  previousSlugs?: string[]; // former slugs, retained for permanent redirects
  title: string; // complete title, metadata and accessibility
  prefix: string; // white portion of the EXISTING two-colour title
  accent: string; // purple portion; may be empty, never duplicate title
  category: string; // display label, e.g. Google Ads, SEO, Tendering
  filter: 'Marketing' | 'Websites' | 'Sales'; // current blog filter buttons
  copy: string; // article intro/excerpt, displayed once above body
  image: string; // absolute HTTPS image URL, or an existing frontend /path
  imageAlt: string;
  service: 'service-websites' | 'service-digital' | 'service-leads' |
           'service-sales' | 'service-tendering' | 'service-strategy';
  publishedAt?: string; // real ISO datetime with timezone
  updatedAt?: string; // real ISO datetime with timezone
  author?: { name: string; url?: string }; // optional real person; omitted = GMFB organisation
  seo?: { title?: string; description?: string; noIndex?: boolean };
  content: (
    { type: 'paragraph'; text: string } |
    { type: 'heading'; level: 2 | 3; text: string } |
    { type: 'list'; items: { text: string; children?: string[] }[] }
  )[];
};
```

Use an editor-friendly Payload blocks/array field or convert the existing rich-text editor into these blocks on delivery. Do not deliver raw HTML, raw Lexical JSON or unapproved block types. Body text is rendered as escaped text, not HTML/Markdown. Preserve nested bullet lists. The frontend renders the intro `copy` before `content`; don't duplicate it as the first body paragraph.

- The frontend repo includes `content/payload-blog-seed.json`: six complete articles, their current slugs, colour-split headings, categories, excerpts, image paths, service links and ALL body blocks. Get the current version from the frontend workspace/repo. If it hasn't been pushed, request that JSON file; do not replace it with summaries or scrape article excerpts.
- Idempotently upsert by `(tenant, slug)` using that seed. A dry run should show six imports and no unrelated changes. Do not wipe or overwrite already-edited GMFB posts on a repeat run. Keep an import marker/checksum if useful.
- Local `/figma/...` image paths in the seed already exist on the frontend and may remain unchanged. Uploaded replacement/new images must have public HTTPS URLs served by the CMS or a declared media/CDN origin. Use versioned/content-hashed file URLs rather than overwriting bytes at an existing image URL, because the frontend image optimiser caches immutable media.
- Preserve verified original publication dates if available; otherwise leave legacy `publishedAt` absent rather than inventing dates. New posts should record the actual first publication time. Use the real last meaningful content update for `updatedAt`; no fake publish dates.
- Support draft/published state. Scheduled publication, if offered, must be excluded until due and trigger a webhook when it becomes public. Read delivery must not expose drafts even to the read-only website token.
- Keep `title` consistent with the combined `prefix` and `accent` display heading (the optional SEO title is separate). Make the title editing workflow clear to editors.
- On a slug edit, append the former slug to `previousSlugs` without collisions. The website will permanently redirect those old URLs to the new slug. Deletion/unpublishing must remove both current and alias URLs from delivery.

## 3. Stable server-to-server delivery API

Expose an HTTPS endpoint such as `GET https://<existing-cms-host>/api/gmfb-blog` accepting:

- `Authorization: Bearer <GMFB_READ_TOKEN>`
- `tenantId=<exact GMFB tenant ID>&page=1&limit=100`

The token must be bound to the tenant; don't trust the query parameter as authorisation. Reject a missing/wrong token or another tenant's ID with 401/403. Limit responses to this tenant's published, due posts and public fields above. Do not return user accounts, email addresses, tokens, drafts or other tenants' records. Use a deterministic editorial sort so the six seeded posts retain their current order; apply pagination after publication filtering.

Return JSON in this exact shape, including an empty tenant:

```json
{
  "tenantId": "<exact string ID>",
  "docs": [{ "tenantId": "<same ID>", "status": "published", "slug": "example", "...": "all fields above" }],
  "hasNextPage": false,
  "nextPage": null
}
```

`nextPage` must be the next page number when `hasNextPage` is true. The frontend requests 100/page, follows all pages, and rejects conflicting slugs, malformed posts and mismatched tenant IDs. Do not cache stale publication state at this API/proxy layer; return `Cache-Control: private, no-store`. CORS is not needed for the server-to-server read. HTTPS media must be reachable by Vercel's image optimiser without login.

## 4. Reliable Vercel revalidation after content changes

Vercel endpoint is already implemented:

```
POST https://gmfb.co.nz/api/revalidate
Authorization: Bearer <GMFB_REVALIDATE_SECRET>
Content-Type: application/json
```

Body (at most 4 KB):

```json
{
  "tenantId": "<exact GMFB tenant ID>",
  "event": "update",
  "slug": "current-post-slug",
  "previousSlug": "former-slug-if-renamed"
}
```

Allowed events: `create`, `update`, `delete`, `publish`, `unpublish`. Omit `previousSlug` unless needed. Use the deleted document's slug on deletion. Never send an arbitrary URL/path or put the secret in a query string. Success is HTTP 200 with `{"revalidated":true,"scope":"gmfb-blog"}`.

- Add tenant-scoped `afterChange`/`afterDelete` integration using the existing Payload hook/job conventions.
- Deliver only AFTER the database transaction has committed so Vercel cannot refetch old data and cache it. Use a durable outbox/job queue (including an existing equivalent) with retries/backoff for timeouts/non-2xx responses; don't silently swallow failed deliveries. Queue creation must participate in the content transaction if supported, and workers must see committed data.
- Trigger for published creates/updates, published-to-draft transitions, deletions of published posts, changes of slug/SEO/category/images and scheduled publication. Draft-only editing need not invalidate the public site. Persist `previousSlug` in the job before it is lost. Don't hook unrelated tenants or create a save/revalidate loop.
- Store the destination and secret in server configuration, e.g. `GMFB_REVALIDATE_URL` and `GMFB_REVALIDATE_SECRET`. Use a stable public deployment/domain that currently routes to the NEW Next.js website. If gmfb.co.nz still serves WordPress, use the verified Vercel production alias temporarily and report that fact; don't send the webhook to the old site.
- The endpoint expires the `gmfb-blog` cache tag and invalidates `/blog`, `/blog/[slug]` and `/sitemap.xml`. Fresh content is fetched on the NEXT request, not pushed into already-open browser tabs. As a fallback, the data cache becomes eligible for refresh after five minutes; that refresh is triggered by the next request. No Vercel rebuild/deploy hook is needed for routine blog edits.

## 5. Frontend environment and cutover

Give the frontend Codex the exact non-secret values for:

```
PAYLOAD_BLOG_API_URL=https://<host>/api/gmfb-blog
PAYLOAD_TENANT_ID=<exact string ID>
PAYLOAD_MEDIA_ORIGIN=https://<media-host>   # only if different from CMS host
```

These separate secrets must be placed in the Vercel **Production** environment and in the VPS's protected configuration, through an authorised secure mechanism:

```
PAYLOAD_BLOG_READ_TOKEN=<tenant-scoped read token>
PAYLOAD_REVALIDATE_SECRET=<same value as VPS GMFB_REVALIDATE_SECRET>
```

Never prefix either secret with `NEXT_PUBLIC_`. Don't paste their values into the return report. Return their secret-store names/secure file location and indicate whether they are already installed on Vercel. If you have verified access and authorisation for this exact Vercel project, configure them there; otherwise provide a private, permission-restricted delivery file for me to copy securely. Do not overwrite existing Resend/form variables.

The frontend already has:
- `NEXT_PUBLIC_SITE_URL=https://gmfb.co.nz`
- GTM container `GTM-WMCKDQ6Z` (preview tracking disabled)
- canonical URLs, social metadata, robots.txt, sitemap.xml and JSON-LD
- existing local content as fallback ONLY while all three Payload connection variables are absent.

Only enable all THREE connection variables together after the tenant has all six seeded posts, authentication is verified and all images work. Once connected, Payload is authoritative: zero posts means zero posts; deleted blogs are not resurrected from source code. API failures are errors, not permission to switch silently to the legacy content. Environment/media-origin changes require a fresh Vercel deployment. Normal subsequent blog changes do not.

## 6. Prove the full workflow

Use a temporary GMFB test article and clean it up afterwards. Verify:
1. Other tenants and existing app health are unchanged; GMFB editor cannot read/write another tenant or attach its media.
2. Missing/wrong delivery token and wrong tenant ID are denied. Drafts/future posts are absent. Pagination and an empty response match the contract.
3. Publishing a brand-new slug appears on `/blog`, its article route and `/sitemap.xml` after a successful webhook, without a rebuild.
4. Body/title/SEO/image edits appear; a slug change redirects the old URL (308) and the sitemap contains only the new URL.
5. Unpublish/delete removes the card and sitemap URL and returns 404 on direct visits. A deliberate webhook failure is retried successfully.
6. No secret appears in browser HTML/JS, public API responses or logs. Vercel image URLs are correct. Do not submit real enquiry emails to test this.

## 7. Return a handoff message for the ORIGINAL FRONTEND CHAT

End with a clearly labelled, copy-pasteable report containing:
- Payload version, repository/service, deployment/migration commands used and health checks.
- Tenant ID and slug, tenant-specific admin/editor URL, public delivery endpoint and media origin.
- Collection/field mapping, stable sort, whether all six articles were seeded intact, real date handling and the six retained slugs.
- Token/secret ENV NAMES and secure delivery location only (not values); list precisely which Vercel variables are still missing.
- Hook/outbox implementation, webhook destination, publish/edit/rename/unpublish/delete test results and retry evidence.
- Any exact contract differences, with real example JSON stripped of secrets; don't describe an incompatible API as ready.
- Instructions to the frontend chat: configure the reported env values and media origin, deploy once, then verify the real API → publish → webhook → blog/article/sitemap/404 flow. The adapter already exists; do not redesign the site or switch back to static articles. If the actual existing Payload API could not implement this contract, list the precise `app/lib/blog-contract.ts`, `app/lib/blog.ts` or image-origin changes required, rather than telling it vaguely to connect Payload.
- Any unresolved blocker (e.g. editor identity, DNS still serving WordPress, unreachable API, webhook protection) and the single concrete action needed.

Proceed within this scope using the app's existing backup/deployment process. Preserve unrelated files, credentials, tenants and data. The goal is editable GMFB blogs with reliable Vercel updates, not a visual redesign.
