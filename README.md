# GMFB website

Responsive Next.js App Router website with TypeScript, Tailwind CSS and Manrope, based on the [GMFB Figma design](https://www.figma.com/design/AppY9V7FFTmHL4aa7NQeXV/GMFB-WEBSITE-RE-DESIGN?node-id=0-1).

## Run locally

```sh
npm install
npm run dev -- --hostname 127.0.0.1 --port 8080
```

If another dev server is using this checkout, use the production preview on port 8080 instead:

```sh
npm run build
npm run start -- --hostname 127.0.0.1 --port 8080
```

## Pages

| Page | Route | Figma frame |
| --- | --- | --- |
| Home | `/` | `2004:7367` |
| About us | `/about-us` | `2004:7540` |
| Services | `/services` | `2004:7628` |
| Portfolio | `/portfolio` | `2004:7777` |
| Contact us | `/contact-us` | `2004:8025` |
| Blog | `/blog` | `2004:8102` |
| Careers | `/careers` | `2052:832` |

Blog entries have individual `/blog/[slug]` routes using the redesigned titles and images, with full article bodies migrated from the original GMFB website and the supplied blog document. These remain the default until the Payload tenant is configured; then published CMS posts, metadata and sitemap entries update through the authenticated revalidation webhook without rebuilding. The category filters work in the browser. Portfolio website and capability carousels advance automatically, and capability cards offer PDF viewing and downloads.

The shared navigation and footer live in `app/components`, with navigation destinations in `app/lib/navigation.ts`. About us links directly to its page; Services has a page link and submenu toggle. Homepage service rows link to their corresponding Services sections. The redesigned footer includes service links, page navigation, info@gmfb.co.nz and 021 249 2619. The header stays visible while scrolling, and all page heroes include the header within one viewport.

The homepage uses the supplied team photo below the hero and a continuously moving client logo banner. The Soul Meat portfolio video plays silently on a loop, while testimonial videos remain manually controlled.

## Forms

The Contact and Careers forms submit to `/api/enquiry`, which validates the fields and sends a plain-text email through Resend. Career applications include the CV attachment (PDF, DOC or DOCX, up to 3 MB). The form shows sending, success and error states and preserves inputs on failure. Same-origin checks, a hidden spam field and Resend idempotency keys protect the submission flow.

Set these server-only environment variables in the hosting project (and in gitignored `.env.local` for local delivery):

- `RESEND_API_KEY`: the existing **GMFB 2.0** sending key.
- `CONTACT_TO`: destination email address; comma-separated addresses are supported.
- `RESEND_FROM` (optional): verified sender override. Defaults to `GMFB Website <forms@weblaunch.co.nz>` using the account’s verified sending domain. Visitors’ email addresses are used as Reply-To.

Never prefix these with `NEXT_PUBLIC_` or commit their values. Environment changes require a new deployment. A successful form response means Resend accepted the email; final delivery can be checked in Resend.

## Assets

Figma photographs, project previews and icons are stored locally under `public/figma`. Byte-identical assets are shared between pages. The supplied logo is in `public/assets/gmfb-logo.png`; the favicon uses the theme purple `#8700ff`. The portfolio includes the supplied Pink Beluga video and David Reid Homes media.

David Reid Homes, Summit Builders and Allendale Electrical project links open their external websites in new tabs. Buttons and links do not have decorative arrow icons.

## Check

```sh
npm run lint
npm run build
npm run test:enquiries
npm run test:blog
```

The enquiry tests use Node’s built-in TypeScript support (Node 22.6+ with `--experimental-strip-types`) and mock the Resend request; they do not send real emails.

## SEO, tracking and CMS

See [SEO and CMS setup](docs/seo-and-cms.md) for canonical metadata, robots/sitemap behaviour, GTM `GTM-WMCKDQ6Z`, analytics events and Vercel environment setup. `.env.example` contains configuration names and no secrets.

Copy the complete [Payload VPS prompt](docs/payload-vps-prompt.md) into the SSH-connected Codex chat. It specifies tenant isolation, the content/delivery contract, migration of all six articles from `content/payload-blog-seed.json`, reliable webhooks and the report to send back to this chat. No real Payload endpoint or credentials are installed yet.

The full mock CMS lifecycle test is `npm run test:blog:integration` (port 8080 must be free). It builds with synthetic CMS environment values; run `npm run build` afterwards to restore the normal preview. The new blog test runner's module-resolution hook requires Node 22.15+ (verified with Node 24).
