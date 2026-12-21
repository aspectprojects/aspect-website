import { bindings, defineConfig } from "cf/config";

// Cloudflare Worker settings for the Aspect Projects website.
export default defineConfig({
	worker: {
		name: "aspect-website",
		compatibilityDate: "2026-12-01",
		compatibilityFlags: ["nodejs_compat"],
		observability: { enabled: true },
		env: {
			// Aspect's CRM (aspect-crm). Website enquiries go to <CRM_URL>/api/leads/web.
			CRM_URL: bindings.text("https://crm.aspectprojects.co.nz"),
			// Key from the CRM (Settings → Website leads). Set it in the Cloudflare dashboard
			// (Workers & Pages → aspect-website → Settings → Variables and Secrets), never in this file.
			CRM_LEADS_KEY: bindings.secret(),
		},
	},
});
