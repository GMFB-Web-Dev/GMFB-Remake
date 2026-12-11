# SEO, Google Tag Manager and Payload blogs

The website's layout, typography and article design remain unchanged. Technical SEO includes per-page canonical URLs and social metadata, a generated social image, Organization/WebSite JSON-LD, BlogPosting/BreadcrumbList JSON-LD, `/robots.txt` and `/sitemap.xml`. Static sitemap entries don't invent update dates. Published CMS posts use their actual date fields. Preview deployments have noindex headers/metadata, a disallow-all robots file, an empty sitemap and disabled GTM. Canonicals always use the configured public domain, never the deployment hostname.

## Google setup

The supplied `GTM-WMCKDQ6Z` container loads after hydration through Next's Script component. `NEXT_PUBLIC_GTM_ID` can override it. Install/configure tags in that container; code installation alone does not create a GA4 property, Ads conversions or publish a GTM workspace.

The data layer emits:

| Event | Trigger | Fields |
| --- | --- | --- |
| `gmfb_page_view` | Initial load and client-side pathname navigation | `page_path`, query-free `page_location`, `page_title` |
| `generate_lead` | Contact enquiry accepted by the API | `form_id: enquiry-form` |
| `career_application_submit` | Career application accepted by the API | `form_id: application-form` |

Configure GA4 page views from `gmfb_page_view`, passing its three fields. Disable automatic initial/history page views if using this manual event so a navigation is not counted twice. Configure a `generate_lead` GA4 event/key event; keep career applications separate from business enquiries. Don't send form contents, email/phone/name/CV data, or URL query parameters into analytics. Review any existing tags in the container before publishing; this integration doesn't change their configuration. Consent requirements/settings should be configured for the tags and markets actually used; this work does not add a visible consent banner.

Use Google Tag Assistant to verify one page view per navigation and events only after accepted submissions. Confirm GA4 DebugView and publish the container. Optional `GOOGLE_SITE_VERIFICATION` adds the Search Console meta token. Verify the domain in Search Console and submit `https://gmfb.co.nz/sitemap.xml` after the new website is live at that domain. Google determines indexing/ranking; these changes don't guarantee positions.

## Payload setup

Give the VPS Codex the complete prompt in [payload-vps-prompt.md](./payload-vps-prompt.md). Its delivery contract is validated by `app/lib/blog-contract.ts`; the server adapter is `app/lib/blog.ts`. The initial content export is `content/payload-blog-seed.json`; regenerate it with `npm run content:export` only when intentionally updating the original migration source.

Copy `.env.example` to a gitignored `.env.local` for local setup. Never overwrite existing configured secrets with empty example values. Production env values must be configured on the exact Vercel project; see the prompt for all names and cutover sequence. Enable the API URL, tenant ID and read token together, only after seeding and verifying the endpoint. The optional media origin is an exact HTTPS origin, not a path. Adding it or changing other environment values needs a new deployment. No Payload credentials are configured in this repo.

`getBlogPosts()` uses Next.js 16 Cache Components (`use cache`, five-minute refresh, one-hour expiry) and the `gmfb-blog` tag. The source API fetch has no second persistent cache. The authenticated `/api/revalidate` POST expires that tag immediately and marks `/blog`, all article routes and `/sitemap.xml` for revalidation on their next visit. New slugs work without a build; renamed slugs use `previousSlugs` for permanent redirects. New slugs use an initial blocking render for correct HTTP redirects/404s; known posts stay prerendered. Already-open tabs/router caches don't receive a live push: refresh/revisit to see changes. There is no arbitrary-path invalidation or unauthenticated GET endpoint.

The frontend keeps the six existing source articles only when Payload is completely unconfigured. A configured empty tenant stays empty. Malformed/cross-tenant data and API failures don't silently restore old content. Preserve media URLs across imports; upload replacements under new immutable URLs to avoid old image-optimiser caches.

The production sitemap renders at request time so Vercel cannot retain a deployment-time XML artifact after a CMS webhook. It reads the same tagged blog data cache as the pages; ordinary edits still use revalidation, not rebuilds.

## Verification

- `npm run lint`
- `npm run test:enquiries` (mocked email, no real sends)
- `npm run test:blog` (validation, tenant isolation, pagination, auth and GTM configuration)
- `npm run test:blog:integration` (mock Payload + a CMS-configured production build on **8080**; exercises publish/edit/rename/unpublish/delete and sitemap updates without rebuilding)
- `npm run test:seo:preview` (preview production build on **8080**; verifies noindex headers/metadata, robots, empty sitemap and disabled GTM)
- `npm run build` afterwards to restore the normal unconfigured local build. The integration harness intentionally builds with synthetic CMS env and writes logs to `/tmp/gmfb-blog-integration.log`.

A real VPS/Vercel test is still required once the tenant is provisioned. Check the VPS report and environment values, redeploy once, then repeat a disposable post lifecycle. If the final domain still serves WordPress, use the verified new Vercel production alias for webhook tests until DNS cutover. Audit verified old WordPress URLs and map their replacements with permanent redirects before launch; do not invent mappings for unknown legacy URLs.
