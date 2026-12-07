# Architecture

A static Astro site with no server code. `npm run build` writes plain HTML, CSS, JS, fonts and images to `dist/`, and Netlify serves that folder. Netlify also applies the redirects, headers and form handling from `netlify.toml`.

## 1. Build output

| Item                                                     | Count  | Source                                      |
| -------------------------------------------------------- | ------ | ------------------------------------------- |
| Localized pages (16 per locale × 3)                      | 48     | `src/pages/[locale]/[...path].astro`        |
| Article pages (3 articles × 3 languages)                 | 9      | same route, from `src/content/insights/`    |
| Localized 404 pages (`/en/404/`, `/es/404/`, `/pt/404/`) | 3      | same route (`notFound` page key)            |
| Fallback `/404.html` (English)                           | 1      | `src/pages/404.astro`                       |
| Root `/index.html` (meta refresh to `/en/`)              | 1      | `src/pages/index.astro`                     |
| **HTML files**                                           | **62** |                                             |
| `sitemap.xml` (54 URLs), `robots.txt`                    | 2      | `src/pages/sitemap.xml.ts`, `robots.txt.ts` |

The 16 pages per locale are: home, about, services, approach, solutions, insights, contact, privacy, terms and thank-you, plus 6 service detail pages. The 404 page key is counted separately above.

## 2. Routing and internationalization

- **Locales** (`src/i18n/config.ts`): `en` (default), `es`, `pt`. Portuguese content is Brazilian and is exposed as `pt-BR` in `lang`, `hreflang` and Open Graph. The URL prefix stays `/pt/`.
- **Slugs** (`src/i18n/routes.ts`): `pageSlugs` and `serviceSlugs` map each page key to a slug in each language. Every page exists in every locale. `pagePath`, `servicePath` and `articlePath` build the URLs, and `pageAlternates` gives the equivalent URLs used by hreflang and the language selector.
- **One route for all pages**: `src/pages/[locale]/[...path].astro` generates every localized URL from the slug map and the article collection, then renders the matching component in `src/components/pages/`. Astro's own URL helpers assume identical slugs across locales, which is why the site uses this custom map.
- **Dictionaries**: `src/i18n/dictionaries/en.ts` defines the `Dictionary` type. `es.ts` and `pt.ts` are typed with it, so a missing or extra key is a compile error. `tests/unit/i18n.test.ts` also checks that array lengths match, that no string is empty and that `{placeholders}` are preserved.
- **Root and unknown URLs**: requests to Netlify's default address, `valorem-systems.netlify.app`, get a 301 to the same path on `https://www.valorem.systems` (first rule in `netlify.toml`). `/` gets a 301 to `/en/` in `netlify.toml` (forced, because `/index.html` exists). `src/pages/index.astro` is the meta-refresh fallback for hosts without redirect rules. Unknown paths under `/en/`, `/es/` and `/pt/` get the localized 404 page with status 404; any other unknown path gets `/404.html`. Nothing redirects by country or browser language.
- `trailingSlash: 'always'` and `build.format: 'directory'` give one canonical form per URL, for example `/en/about/`.

## 3. Content

- **Copy** lives in the dictionaries, including page titles and meta descriptions. Components hold no user-visible text.
- **Articles** are Markdown files in `src/content/insights/<locale>/`, validated by the schema in `src/content.config.ts`. `translationKey` links the three language versions. The schema fixes `author` to `"Valorem Systems"` so that no person can be invented as an author.
- **Company facts** are in `src/config/site.ts`. Unknown values are `null`; components and JSON-LD skip them.
- **Markdown tables** are wrapped by `src/markdown/scrollable-tables.mjs`, a Sätteri hast plugin, in a focusable, labelled region (`role="region"`, `tabindex="0"`, `aria-label` built from the column headers). Wide tables scroll horizontally on narrow screens without making the page overflow.

## 4. Page shell, SEO and structured data

`src/layouts/BaseLayout.astro` provides the `<html lang>`, the theme bootstrap, `SeoHead`, the skip link, `Header`, `<main id="main">`, `Footer` and the site script.

`src/components/layout/SeoHead.astro` emits:

- the title and description, `color-scheme` and `theme-color`;
- an absolute canonical URL;
- reciprocal `hreflang` alternates for `en`, `es` and `pt-BR`, plus `x-default` pointing to English;
- Open Graph and Twitter card tags, with the per-locale image `/og/og-<locale>.png` (1200×630);
- the favicons, a sitemap link and a preload of the main Archivo font file;
- JSON-LD blocks.

The noindex pages (thank-you and 404) get `robots: noindex, follow` and no canonical or alternate links.

JSON-LD (`src/utils/structured-data.ts`):

| Page        | Types                                                           |
| ----------- | --------------------------------------------------------------- |
| Home        | `Organization`, `WebSite`                                       |
| About       | `Organization`                                                  |
| Service     | `Service` (provider → the organization `@id`)                   |
| Article     | `Article`                                                       |
| Breadcrumbs | `BreadcrumbList` (pages using `PageHeader` crumbs and articles) |

`jsonLdString` escapes `<` as `<`, so no content can close the `<script>` element early. Only facts that exist are emitted: no address, phone, ratings or founding date.

**Sitemap**: `src/pages/sitemap.xml.ts` lists the 45 indexable pages and the 9 articles. Each entry carries `xhtml:link` alternates (`en`, `es`, `pt-BR`, and `x-default` when an English version exists), and articles also get `<lastmod>`. Alternates are listed only for translations that exist.

**robots.txt** (`src/pages/robots.txt.ts`): on production builds (`CONTEXT=production`) and on local builds, it allows everything and points to the sitemap. On deploy previews and branch deploys, it disallows everything.

**Origin**: `site` in `astro.config.mjs` is `SITE_URL`, else Netlify's `URL`, else `http://localhost:4321`.

## 5. Client-side scripts (progressive enhancement)

All scripts are external files. The home page loads three of them, about 3 KiB transferred in total as measured by Lighthouse (see QA-REPORT); the contact page adds the form script. Every feature works, or degrades to plain links, without them.

| File                                 | Role                                                                                                                                                                                                                                                                                                         |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `public/scripts/theme-init.js`       | Runs in `<head>` before first paint. It adds the `js` class and applies the saved theme from `localStorage` (`vs-theme`), with dark as the default. This prevents a flash of the wrong theme. It is a static file because the CSP forbids inline scripts.                                                    |
| `src/scripts/site.ts`                | Theme toggle, mobile menu (focus moved in and restored, Escape closes it) and the services mega menu (button, Escape, hover intent on fine pointers).                                                                                                                                                        |
| `src/scripts/contact-form.ts`        | Localized validation, a focused error summary, per-field errors and a character counter. It submits URL-encoded data with `fetch` to the form's own `action` (Netlify Forms). On a network failure the text is kept and the error is announced. On success the browser goes to the localized thank-you page. |
| `src/scripts/resolution-sequence.ts` | Plays the hero "Resolution" diagram once, only when motion is allowed. The final state is defined in CSS, so with reduced motion or no JS the finished diagram shows immediately.                                                                                                                            |

The hero diagram geometry (`src/components/animations/resolution.ts`) is computed at build time with a fixed seed, so builds are reproducible. The methodology line on the home page needs no script: it uses CSS scroll-driven animations (`animation-timeline`) where the browser supports them and motion is allowed, and is otherwise shown fully drawn.

## 6. Styling

- Tailwind CSS 4 is imported in `src/styles/global.css`. The tokens (colour, type, spacing and motion) are CSS custom properties, with one set for `[data-theme="dark"]` (the default) and one for `[data-theme="light"]`. See `docs/DESIGN-SYSTEM.md`.
- Component styles use Astro `<style>` blocks, which are scoped and bundled into external CSS. `build.inlineStylesheets: 'never'` and `vite.build.assetsInlineLimit: 0` ensure nothing is inlined. This keeps `style-src 'self'` and `script-src 'self'` workable.
- Fonts are self-hosted through Fontsource and bundled into `/_astro/` with hashed file names.

## 7. Contact form

`src/components/pages/ContactPage.astro` renders a static form: `name="contact"`, `method="POST"`, `data-netlify="true"`, `netlify-honeypot="bot-field"` and `action` set to the localized thank-you page. Netlify detects it at deploy time from the built HTML. The form is identical in all three languages: same name and same fields. The language is sent in a hidden `language` field. Without JavaScript the form posts natively and uses browser validation.

## 8. Tests

| Suite                    | Runs against                                                                           | Covers                                                                                                                                                                                                                                                                              |
| ------------------------ | -------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `tests/unit` (Vitest)    | source                                                                                 | Dictionary parity, no empty strings, placeholders, route count and slug format, noindex set, article translation pairs                                                                                                                                                              |
| `tests/dist` (Vitest)    | `dist/`                                                                                | Titles, descriptions, single `h1`, `lang`, canonical and reciprocal hreflang, JSON-LD validity, CSP compatibility (no inline code or styles, same-origin resources), internal links and fragments, form markup, sitemap, robots, `netlify.toml`                                     |
| `tests/e2e` (Playwright) | `astro preview` on port 4322, with the production headers from `netlify.toml` injected | axe (WCAG 2.0–2.2 A/AA tags) on every page in both themes, CSP violations and console errors, theme persistence without a flash, language switching, keyboard navigation, form validation, submission and failure, reduced motion, no-JS baseline, horizontal overflow at 10 widths |

The e2e fixture (`tests/e2e/fixtures.ts`) reads the `/*` headers from `netlify.toml` and injects them into every local response, so the real CSP is exercised. It strips `upgrade-insecure-requests` from the CSP because the local preview runs on HTTP.

## 9. Brand asset pipeline

`scripts/generate-brand-assets.mjs` (`npm run assets:brand`) renders the favicons, the brand marks and the Open Graph images with Playwright's Chromium. It reads the same logo geometry (`src/components/ui/logo-geometry.ts`) and dictionaries as the site. The outputs are committed in `public/`, so production builds need no browser.
