import { satteri } from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { fonts } from './src/fonts.mjs';
import { responsiveImages } from './src/plugins/images.mjs';
import { mathml } from './src/plugins/mathml.mjs';

export default defineConfig({
  site: 'https://risav.dev',
  // Vercel serves pens.html at /pens, the address each post has always had.
  trailingSlash: 'never',
  // The whole stylesheet is about 3 KB compressed, so it travels inside each page.
  build: { format: 'file', inlineStylesheets: 'always' },
  // Pages in view are fetched ahead of the click; Prerender.astro has Chrome draw them too.
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },
  experimental: { clientPrerender: true },
  fonts,
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp',
      // Encodes nearly seven times faster than the default effort of 4, for files 2% larger.
      config: { avif: { effort: 2 } },
    },
  },
  integrations: [sitemap()],
  markdown: {
    processor: satteri({
      features: { math: true },
      mdastPlugins: [mathml],
      hastPlugins: [responsiveImages('(min-width: 46rem) 44rem, 100vw')],
    }),
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
});
