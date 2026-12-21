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
| `/api/enquiry` | Enquiry form endpoint: creates or updates the HubSpot contact and adds the enquiry as a note |

Content (projects and articles) lives in `src/data/content.ts` for now. The staff portal will replace this with a database and an approval step.

## Forms

- **Enquiries** go to HubSpot through `/api/enquiry`. Set the `HUBSPOT_TOKEN` secret (a HubSpot private app token with `crm.objects.contacts.write` and notes access). Without it, enquiries are accepted but not stored, and the form says so.
- **Email sign-ups** post straight to Aspect's email platform (`<EMAIL_PLATFORM_URL>/subscribe`), which handles double opt-in and spam protection. Set `EMAIL_PLATFORM_URL` in `src/data/site.ts`. In the email platform's settings, set the sign-up redirect to `https://www.aspectprojects.co.nz/subscribed`.

## Develop

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # static pages plus the Worker for /api routes
```

## Deploy

In the Cloudflare dashboard: **Workers & Pages → Create → Import a repository**, choose this repository, build command `npm run build`, deploy command `npx cf deploy --prebuilt`. Every push to `main` redeploys. Add the `HUBSPOT_TOKEN` secret under **Settings → Variables and Secrets**.

## Brand

Monochrome palette, Lato, square corners, NZ English. Tokens are in `src/styles/global.css`. Use only the logo files in `public/brand/`.

## Before launch

- Content is marked as a preview (`PREVIEW` in `src/layouts/Base.astro` adds a banner and `noindex`). Turn it off once Trent has approved the content.
- Replace AI-generated illustrations with real photography where possible; never present them as Aspect projects.
- Supply the privacy policy (`/privacy`).
