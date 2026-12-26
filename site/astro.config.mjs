import { satteri } from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { mathml } from './src/plugins/mathml.mjs';

export default defineConfig({
  site: 'https://risav.dev',
  // Vercel serves pens.html at /pens, the address each post has always had.
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [sitemap()],
  markdown: {
    processor: satteri({ features: { math: true }, mdastPlugins: [mathml] }),
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
});
