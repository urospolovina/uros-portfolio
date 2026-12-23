import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://urospolovina.com',
  output: 'static',
  trailingSlash: 'always',
  build: {
    // Pages are folder/index.astro, and /sr/404.astro becomes /sr/404.html.
    // Cloudflare serves the nearest 404.html, so Serbian URLs get a Serbian 404 page.
    format: 'preserve',
    // The Content-Security-Policy allows stylesheets from this origin only.
    inlineStylesheets: 'never',
  },
  compressHTML: true,
  devToolbar: { enabled: false },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      i18n: { defaultLocale: 'en', locales: { en: 'en', sr: 'sr-Latn' } },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    build: { assetsInlineLimit: 0 },
  },
});
