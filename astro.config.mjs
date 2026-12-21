// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

// Pages are built as static HTML by default. Routes that must run on the server
// (form endpoints, and later the staff portal) opt out with `export const prerender = false`.
export default defineConfig({
  site: 'https://www.aspectprojects.co.nz',
  adapter: cloudflare({ imageService: 'passthrough' }),
  trailingSlash: 'never',
  build: { format: 'file' },
});
