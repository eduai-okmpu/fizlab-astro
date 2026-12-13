// @ts-check
import { defineConfig } from 'astro/config';

// BASE_PATH lets the same code run at a domain root (Cloudflare, own domain)
// or under a sub-path (GitHub Pages project site, e.g. /fizlab-astro).
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base,
  trailingSlash: 'always',
  build: { format: 'directory', assets: 'assets' },
});
