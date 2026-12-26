import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://funwithagents.com',
  trailingSlash: 'always',
  integrations: [sitemap()],
  markdown: { shikiConfig: { theme: 'github-dark-default' } },
  // The content lives next to the site, not inside it.
  vite: { server: { fs: { allow: ['..'] } } },
});
