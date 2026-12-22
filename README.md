# Aspect Projects website

The public website for Aspect Projects Ltd (www.aspectprojects.co.nz), with the staff portal to follow. Built with [Astro](https://astro.build) and hosted on Cloudflare Workers, alongside the email platform.

## Pages

| Path | Page |
| --- | --- |
| `/` | Homepage (hero video, focus areas, how we work, latest posts, enquiry form) |
| `/commercial-fitouts`, `/learning-environments` | Focus-area pages |
| `/projects-news` | Projects & News, with type and focus-area filters |
| `/projects/<slug>` | Feature project pages |
| `/news/<slug>` | Articles |
| `/api/enquiry` | Enquiry form endpoint: sends each enquiry to Aspect's CRM, where it becomes a new deal in Lead |

Content (projects and articles) lives in `src/data/content.ts` for now. The staff portal will replace this with a database and an approval step.

## Forms

- **Enquiries** go to Aspect's CRM (aspect-crm) through `/api/enquiry`, using the CRM's **Website leads** endpoint (`POST <CRM_URL>/api/leads/web`). In the CRM, an admin creates a key under **Settings → Website leads** and picks who owns website leads; add that key here as the `CRM_LEADS_KEY` secret. `CRM_URL` is set in `cloudflare.config.ts` (`https://crm.aspectprojects.co.nz`). Without the key, enquiries are accepted but not stored, and the form says so.
- **Email sign-ups** post straight to Aspect's email platform (`<EMAIL_PLATFORM_URL>/subscribe`), which handles double opt-in and spam protection. `EMAIL_PLATFORM_URL` is set in `src/data/site.ts` (https://email.aspectprojects.co.nz). In the email platform's settings, set the sign-up redirect to `https://www.aspectprojects.co.nz/subscribed`.

## Develop

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # static pages plus the Worker for /api routes
```

## Deploy

In the Cloudflare dashboard: **Workers & Pages → Create → Import a repository**, choose this repository, build command `npm run build`, deploy command `npx cf deploy --prebuilt` (not the default `npx wrangler deploy`, which doesn't read `cloudflare.config.ts`). Node 22.23.4 or newer is needed; `.node-version` sets it for Cloudflare's build. Every push to `main` redeploys. Add the `CRM_LEADS_KEY` secret under **Settings → Variables and Secrets**.

## Brand

Monochrome palette, Lato, square corners, NZ English. Tokens are in `src/styles/global.css`. Use only the logo files in `public/brand/`.

## Before launch

- Content is marked as a preview (`PREVIEW` in `src/layouts/Base.astro` adds a banner and `noindex`). Turn it off once Trent has approved the content.
- Replace AI-generated illustrations with real photography where possible; never present them as Aspect projects.
- Supply the privacy policy (`/privacy`).
