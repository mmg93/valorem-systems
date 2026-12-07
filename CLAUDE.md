# CLAUDE.md — working rules for this repository

Institutional website of Valorem Systems: Astro 7 static site, three languages, deployed on Netlify. Read [README.md](README.md) for commands and [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) before changing structure.

## Priorities (in order)

Owner requirements → security → accessibility → functional correctness → performance → simplicity → visual quality.

## Non-negotiable rules

1. **Content integrity.** Never invent clients, cases, testimonials, figures, certifications, awards, offices, history, founding date, team size, partners, contact data or legal data. Unknown company facts stay `null` in `src/config/site.ts`, and anything that depends on them is not rendered. Conceptual examples must read as examples, never as real projects. No placeholder text, empty links or dead buttons.
2. **Three languages, always together.** Every user-visible string lives in `src/i18n/dictionaries/{en,es,pt}.ts`. `en.ts` defines the `Dictionary` type, so `es.ts` and `pt.ts` must have the same keys. Portuguese is Brazilian (`pt-BR`, "você"). New pages need slugs for all three locales in `src/i18n/routes.ts`. Articles need all three translations with the same `translationKey`.
3. **Strict CSP.** No inline `<script>` (except JSON-LD data), no `<style>` elements in the output, no `style=""` attributes, no `on*=` handlers, no third-party origins. Astro component `<style>` blocks are fine: they are bundled into external CSS. Setting CSS properties from scripts through `element.style.setProperty` is fine. Do not loosen the policy in `netlify.toml` to make something work.
4. **Works without JavaScript.** Content, navigation and the contact form must work with scripts disabled; scripts only enhance.
5. **Accessibility: WCAG 2.2 AA.** Keyboard operable, visible focus, labelled controls, `prefers-reduced-motion` respected, contrast checked in both themes.
6. **Privacy.** No analytics, pixels, trackers or non-essential cookies unless the owner explicitly asks for them. The only stored value is the theme choice (`localStorage` key `vs-theme`).
7. **Legal pages are drafts** pending legal review. Keep the notice until counsel approves the text. Do not claim GDPR, LGPD, SOC 2 or ISO compliance.
8. **Git and deployment.** Never commit, push, merge, deploy or change repository visibility without explicit authorization. Never force-push. Never commit `.env` files, secrets or personal data.

## How to work

- Make the smallest change that solves the problem, and match the existing style. Do not refactor code you were not asked to touch.
- Before claiming something works, run the relevant checks and read their output:
  - `npm run check`, `npm run lint`, `npm run format:check`
  - `npm run test` (unit)
  - `npm run build && npm run test:dist` (built output: SEO, CSP, links, form, sitemap, `netlify.toml`)
  - `npx playwright test` after a build (axe in both themes, interactions, overflow at 10 widths)
  - or all of them: `npm run verify`
- Performance claims need a measurement (Lighthouse or Playwright), stated with its date and conditions.
- After changing a Markdown plugin in `astro.config.mjs`, delete `node_modules/.astro/data-store.json`. Rendered articles are cached there.
- After changing the logo geometry, the brand colours or the hero slogan, run `npm run assets:brand` and commit the regenerated files in `public/`.
- `astro preview` runs as a single background process with a lock file. Playwright starts its own server with `--ignore-lock` on port 4322.

## Where things are

| Need to change…                | File(s)                                                                |
| ------------------------------ | ---------------------------------------------------------------------- |
| Copy, labels, SEO titles       | `src/i18n/dictionaries/*.ts`                                           |
| URL slugs                      | `src/i18n/routes.ts`                                                   |
| Company facts                  | `src/config/site.ts`                                                   |
| Articles                       | `src/content/insights/<locale>/*.md` (schema: `src/content.config.ts`) |
| Colours, type, spacing, motion | `src/styles/global.css` (see `docs/DESIGN-SYSTEM.md`)                  |
| Headers, CSP, redirects, Node  | `netlify.toml` (`.nvmrc` must match `NODE_VERSION`)                    |
| Structured data                | `src/utils/structured-data.ts`                                         |
