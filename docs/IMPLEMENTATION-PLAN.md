# Implementation Plan

Engineering policy: `karpathy-guidelines` (think before coding, simplicity first, surgical changes, goal-driven execution). Visual policy: `frontend-design`.

## Assumptions (stated, to be confirmed by the owner)

1. The six business lines, slogans, mission, vision and values in the master prompt are **proposals** awaiting owner confirmation; they are centralised in the dictionaries and can be edited without touching components.
2. No company contact data, address, legal entity data, social profiles or founding date were provided. They are stored as `null` in `src/config/site.ts` and every element depending on them is hidden.
3. The production domain is unknown. The canonical origin comes from `SITE_URL`, else Netlify’s `URL` variable, else `http://localhost:4321` for local builds only.
4. Article publication dates are set to the date the content was written (2026-12-06); they must be updated to the real publication date at launch.
5. Default theme is dark for every visitor (brief: “Dark Mode será a identidade visual inicial”); the visitor’s explicit choice is persisted in `localStorage`.

## Key technical decisions

| Decision                                                                   | Alternatives considered                   | Reason                                                                                                 |
| -------------------------------------------------------------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Astro 7.4 static output, no adapter                                        | Netlify adapter / SSR                     | Institutional site; no server code needed                                                              |
| TypeScript 6.0.x (not 7.0)                                                 | TS 7                                      | `@astrojs/check` peer range is `^5 \|\| ^6`; `typescript-eslint` requires `<6.1`                       |
| Tailwind CSS 4 via `@tailwindcss/vite`                                     | Tailwind 3 / plain CSS                    | Current major; tokens in CSS `@theme`                                                                  |
| One catch-all route `src/pages/[locale]/[...path].astro` + typed route map | Astro `getRelativeLocaleUrl`              | Astro helpers assume identical slugs across locales; localized slugs were required                     |
| Native Astro `i18n` config (`pt` path ↔ `pt-BR`, `pt` codes)               | Fully manual                              | Satisfies “native i18n when adequate”; route map handles slugs                                         |
| Typed dictionaries `en.ts` → `Dictionary` type → `es.ts`/`pt.ts`           | JSON + runtime lookup                     | Missing/extra keys are compile errors; a unit test also checks array lengths and empty strings         |
| No inline `<script>`/`<style>`/`style=""`                                  | Astro `security.csp` meta tag with hashes | Single strict header CSP (`script-src 'self'; style-src 'self'`) that can also carry `frame-ancestors` |
| Fontsource packages imported in CSS                                        | Astro Fonts API                           | The Fonts API injects an inline `<style>`; Fontsource is bundled into the external stylesheet          |
| Custom `sitemap.xml` endpoint                                              | `@astrojs/sitemap`                        | The integration pairs locales by identical path; ours are localized                                    |
| Netlify Forms, native POST + progressive `fetch`                           | Backend / third-party form service        | No backend; works without JS                                                                           |
| `compressHTML: true`                                                       | v7 default `'jsx'`                        | `'jsx'` strips whitespace between inline elements, risky in translated prose                           |
| No solution filters                                                        | Filter UI                                 | Eight categories are served better by an in-page index; filters would add JS without value             |

## Phases and verification

| Phase | Goal                            | Verification                                                     |
| ----- | ------------------------------- | ---------------------------------------------------------------- |
| 00    | Environment, repository, skills | Repo/remote confirmed; skills read; limitations recorded         |
| 01    | Direction and plan              | This file + `DESIGN-SYSTEM.md`                                   |
| 02    | Foundation                      | `npm run build` and `npm run check` pass with i18n routes        |
| 03    | Homepage                        | Screenshots 1440/768/390 inspected; axe clean                    |
| 04    | All pages                       | Every route in the map builds in 3 locales; no broken links      |
| 05    | Translations                    | Dictionary parity test; article pairs complete                   |
| 06    | Production                      | Headers/CSP verified against built HTML; forms present in `dist` |
| 07    | QA                              | Unit, dist and e2e suites run; Lighthouse lab run recorded       |
| 08    | Delivery                        | Docs reflect implementation; git diff reviewed; report           |

## Acceptance criteria (verifiable)

1. `npm run build` exits 0 and produces every route of the master prompt in `en`, `es`, `pt` (48 pages) plus 9 article pages and localized 404 pages. Result: 62 HTML files = 48 + 9 + 3 localized 404 pages + `/404.html` + the root redirect page (`docs/ARCHITECTURE.md` §1).
2. `npm run check` and `npm run lint` report 0 errors.
3. Dictionaries: `es` and `pt` have exactly the keys and array lengths of `en`; no empty strings.
4. Every internal `href`/`src` in `dist` resolves to a built file.
5. Every indexable page: unique `<title>` and description, absolute canonical, reciprocal `hreflang` for `en`, `es`, `pt-BR` plus `x-default`.
6. `sitemap.xml` lists all indexable pages with alternates and excludes thank-you and 404 pages, which carry `noindex`.
7. The contact form exists in static HTML with `data-netlify="true"`, a `form-name` field and a honeypot.
8. No inline executable script, `<style>` element or `style` attribute in `dist` (CSP compatibility).
9. E2E: no console errors; theme persists; language switch keeps the equivalent page; mobile menu operable by keyboard; localized validation messages; reduced motion shows the final hero state; no horizontal overflow at 320–2560 px; no serious/critical axe violations. Result: 146/146 tests pass, with zero axe violations of any severity (`docs/QA-REPORT.md` §4).
10. Lighthouse (lab, local) ≥ 95 in all four categories on the home page and one service page — reported as measured, not assumed. Result: Accessibility, Best Practices and SEO score 100 on all 5 page × device combinations. Performance scores 100 on four of them; the home page on mobile has a median of 100 over 5 runs (range 99–100) (`docs/QA-REPORT.md` §6).
