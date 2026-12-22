import { bindings, defineConfig } from "cf/config";

// Cloudflare Worker settings for the Aspect Projects website.
//
// Secret (optional, so the site deploys without it):
//   CRM_LEADS_KEY  key from the CRM (Settings → Website leads), used to send website
//                  enquiries to aspect-crm. Set it in the Cloudflare dashboard
//                  (Workers & Pages → aspect-website → Settings → Variables and Secrets),
//                  never in this file. Until it's set, enquiries are accepted but not stored.
export default defineConfig({
	worker: {
		name: "aspect-website",
		compatibilityDate: "2026-12-01",
		compatibilityFlags: ["nodejs_compat"],
		observability: { enabled: true },
		env: {
			// Aspect's CRM (aspect-crm). Website enquiries go to <CRM_URL>/api/leads/web.
			CRM_URL: bindings.text("https://crm.aspectprojects.co.nz"),
			// Session storage for Astro (created by the first deploy as "aspect-website-session").
			SESSION: bindings.kv({ id: "cd77fdcca6a7497e87c647d58e558e3a" }),
		},
	},
});
