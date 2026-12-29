// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Public URL (GitHub Pages user site). Used for canonical URLs, OG tags and the sitemap.
export default defineConfig({
  site: 'https://jpadsala-dev.github.io',
  redirects: {
    '/fit': '/ask/',
  },
  integrations: [sitemap()],
  // Hide Astro's floating dev toolbar so localhost looks like the real site.
  devToolbar: { enabled: false },
});
