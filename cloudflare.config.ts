import { defineConfig } from "cf/config";

// Cloudflare Worker settings for the Aspect Projects website.
// Secrets are set in the Cloudflare dashboard (Workers & Pages > aspect-website >
// Settings > Variables and Secrets), never in this file:
//   HUBSPOT_TOKEN   HubSpot private app token, used to record website enquiries
export default defineConfig({
	worker: {
		name: "aspect-website",
		compatibilityDate: "2026-12-01",
		compatibilityFlags: ["nodejs_compat"],
		observability: { enabled: true },
	},
});
