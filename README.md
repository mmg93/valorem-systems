# Valorem Systems — institutional website

Static, trilingual (English, Spanish, Brazilian Portuguese) website for Valorem Systems, a business and technology consulting and custom software company. Built with Astro and deployed on Netlify.

> **Status:** implementation complete for the first release, **not yet launched**. Company data, the brand identity, the copy and the legal texts are awaiting the owner's approval. See [docs/LAUNCH-CHECKLIST.md](docs/LAUNCH-CHECKLIST.md).

## Stack

| Layer      | Choice                                                            | Version (pinned in `package.json`) |
| ---------- | ----------------------------------------------------------------- | ---------------------------------- |
| Framework  | Astro, static output (SSG), no adapter, no server code            | 7.4.14                             |
| Language   | TypeScript, `strict`                                              | 6.0.3                              |
| Styles     | Tailwind CSS via `@tailwindcss/vite`, design tokens in CSS        | 4.3.5                              |
| Icons      | Lucide (`@lucide/astro`), rendered to inline SVG at build time    | 1.88.0                             |
| Fonts      | Archivo and Source Serif 4 (Fontsource, self-hosted)              | 5.3.x                              |
| Markdown   | Sätteri processor (`@astrojs/markdown-satteri`)                   | 0.4.10                             |
| Forms      | Netlify Forms (static HTML form, progressive `fetch` submission)  | —                                  |
| Unit tests | Vitest                                                            | 5.1.2                              |
| E2E tests  | Playwright (Chromium) + axe-core                                  | 1.63.0 / 4.14.1                    |
| Runtime    | Node.js `>= 22.23.4` (`.nvmrc`: 22.23.5), npm                     | —                                  |
| Hosting    | Netlify (`netlify.toml`: build, redirects, security headers, CSP) | —                                  |

No React or other client framework, no backend, database, authentication, analytics, trackers or third-party requests.

## Quick start

```bash
nvm use            # or install Node 22.23.5
npm ci
npm run dev        # http://localhost:4321 → redirects to /en/
```

## Scripts

| Command                | What it does                                                                                       |
| ---------------------- | -------------------------------------------------------------------------------------------------- |
| `npm run dev`          | Development server with hot reload.                                                                |
| `npm run build`        | Static build into `dist/` (62 HTML files, `sitemap.xml`, `robots.txt`).                            |
| `npm run preview`      | Serves `dist/` locally.                                                                            |
| `npm run check`        | `astro check`: TypeScript and Astro diagnostics.                                                   |
| `npm run lint`         | ESLint.                                                                                            |
| `npm run format`       | Prettier (write). `npm run format:check` only checks.                                              |
| `npm run test`         | Unit tests (`tests/unit`): dictionary parity, routes, article translations.                        |
| `npm run test:dist`    | Tests on the built site (`tests/dist`): SEO, CSP compatibility, links, form, sitemap, Netlify.     |
| `npm run test:e2e`     | Builds, then runs Playwright (`tests/e2e`): accessibility, interactions, layout at 10 widths.      |
| `npm run verify`       | Everything above in order: check → lint → unit → build → dist → e2e.                               |
| `npm run assets:brand` | Regenerates favicons, brand marks and Open Graph images in `public/` (needs Playwright's browser). |

Playwright needs Chromium: `npx playwright install chromium` on a new machine.

## URLs

| Language          | Prefix | Example service page                 |
| ----------------- | ------ | ------------------------------------ |
| English (default) | `/en/` | `/en/services/custom-software/`      |
| Español           | `/es/` | `/es/servicios/software-a-medida/`   |
| Português (pt-BR) | `/pt/` | `/pt/servicos/software-customizado/` |

`/` redirects to `/en/` (301). Slugs are localized; the language selector links each page to its equivalent in the other languages. There is no automatic redirect by country or browser language.

## Project structure

```text
src/
  pages/              [locale]/[...path].astro (every localized page), index.astro (root redirect),
                      404.astro, sitemap.xml.ts, robots.txt.ts
  i18n/               config.ts (locales), routes.ts (localized slugs), dictionaries/{en,es,pt}.ts
  content/insights/   articles in Markdown, one folder per language
  components/         layout/, navigation/, pages/, sections/, ui/, animations/, insights/
  scripts/            client-side progressive enhancement (site, contact form, hero sequence)
  styles/global.css   design tokens (dark and light), typography, layout utilities
  config/site.ts      company data (unknown values stay null and are hidden)
  utils/              JSON-LD builders, breadcrumbs, article helpers
  markdown/           Markdown plugin (scrollable, labelled tables)
public/               favicons, brand marks, Open Graph images, theme bootstrap script
scripts/              generate-brand-assets.mjs
tests/                unit/, dist/, e2e/
docs/                 project documentation (below)
```

## Documentation

| Document                                                   | Contents                                                         |
| ---------------------------------------------------------- | ---------------------------------------------------------------- |
| [docs/IMPLEMENTATION-PLAN.md](docs/IMPLEMENTATION-PLAN.md) | Assumptions, technical decisions, phases, acceptance criteria    |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)               | How routing, i18n, content, SEO, scripts and tests fit together  |
| [docs/DESIGN-SYSTEM.md](docs/DESIGN-SYSTEM.md)             | Creative direction, tokens, typography, motion, preliminary logo |
| [docs/CONTENT-GUIDE.md](docs/CONTENT-GUIDE.md)             | Editing copy, adding articles and translations, replacing assets |
| [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)                   | Netlify setup, environment variables, forms, domain, rollback    |
| [docs/SECURITY.md](docs/SECURITY.md)                       | CSP, headers, privacy posture, dependency audit, owner decisions |
| [docs/LAUNCH-CHECKLIST.md](docs/LAUNCH-CHECKLIST.md)       | Everything that must happen before going live                    |
| [docs/QA-REPORT.md](docs/QA-REPORT.md)                     | Measured test, accessibility and performance results             |
| [CLAUDE.md](CLAUDE.md)                                     | Working rules for AI-assisted changes to this repository         |

## License

Proprietary. No license is granted and the repository has no `LICENSE` file. Do not add an open-source license without the owner's written authorization. Third-party packages keep their own licenses (see `node_modules/*/LICENSE`).
