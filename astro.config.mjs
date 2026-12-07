import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Set SITE_URL in Vercel once a custom domain is connected.
const site = process.env.SITE_URL || 'https://ajoba-gods-gift-shack.vercel.app';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'never',
  integrations: [sitemap()],
});
