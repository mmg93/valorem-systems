// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { satteri } from '@astrojs/markdown-satteri';
import scrollableTables from './src/markdown/scrollable-tables.mjs';

/**
 * Public origin used for canonical URLs, hreflang, Open Graph and the sitemap.
 * Priority: explicit SITE_URL → Netlify's production URL → local preview.
 * Netlify sets `URL` automatically to the site's primary (production) URL.
 */
const site = process.env.SITE_URL || process.env.URL || 'http://localhost:4321';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  // v7 defaults to 'jsx', which removes whitespace between inline elements;
  // translated prose with inline links needs HTML-aware compression.
  compressHTML: true,
  i18n: {
    locales: ['en', 'es', { path: 'pt', codes: ['pt-BR', 'pt'] }],
    defaultLocale: 'en',
    routing: {
      prefixDefaultLocale: true,
      // The root redirect is explicit in src/pages/index.astro (and in netlify.toml).
      redirectToDefaultLocale: false,
    },
  },
  build: {
    format: 'directory',
    // Keep every stylesheet external so the CSP can stay `style-src 'self'`.
    inlineStylesheets: 'never',
  },
  markdown: {
    processor: satteri({ hastPlugins: [scrollableTables] }),
  },
  prerenderConflictBehavior: 'error',
  devToolbar: { enabled: false },
  vite: {
    plugins: [tailwindcss()],
    build: {
      // Never inline scripts or assets as data URIs (CSP: script-src 'self').
      assetsInlineLimit: 0,
    },
  },
});
