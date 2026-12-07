# Content Guide

How to change text, company information, articles, pages and brand assets without breaking the three languages, SEO or the security policy. After any change, run `npm run verify` (or at least `npm run check`, `npm run test`, `npm run build` and `npm run test:dist`).

## 1. Content rules

1. **Nothing invented.** No clients, case studies, testimonials, statistics, savings percentages, certifications, awards, partners, team members, offices or dates that the owner has not confirmed. Conceptual examples must be phrased as examples ("for example, a company that…") and never as delivered projects.
2. **No external claims without a source.** The articles contain no statistics or citations. If you add one, link to the primary source and check it first.
3. **Tone:** clear, sober and specific. Business outcomes come before technology. Avoid hype words such as "revolutionary", "cutting-edge" or "AI-powered everything".
4. **Every change in three languages.** A text changed only in English is an incomplete change.
5. **No placeholder text,** no "coming soon" sections, no links to pages that do not exist.

## 2. Editing copy

All interface text, page copy, SEO titles and meta descriptions are in:

- `src/i18n/dictionaries/en.ts`: the reference; it defines the `Dictionary` type
- `src/i18n/dictionaries/es.ts`: neutral international Spanish, formal **usted**
- `src/i18n/dictionaries/pt.ts`: Brazilian Portuguese, **você**

Rules:

- Keep the same keys and the same number of items in every array. `npm run check` fails on a missing key, and `npm run test` fails on a different array length or an empty string.
- Keep `{placeholders}` (for example `{count}`) unchanged in every language. The unit test checks this.
- Meta descriptions should be about 120–160 characters. The dist test fails below 30 or above 200 characters.
- Page titles must be unique per language.
- The company name "Valorem Systems" is never translated. The slogans are translated, and the Open Graph images are generated from the translated hero slogan (see §7).

## 3. Company information

`src/config/site.ts` holds the facts that must come from the owner. They are all empty today:

| Field            | Where it is used when set                          |
| ---------------- | -------------------------------------------------- |
| `legalName`      | `Organization` JSON-LD (`legalName`)               |
| `email`          | `Organization` JSON-LD (`email`)                   |
| `phone`          | `Organization` JSON-LD (`telephone`)               |
| `foundingDate`   | `Organization` JSON-LD (`foundingDate`, ISO date)  |
| `socialProfiles` | Footer links and `Organization` JSON-LD (`sameAs`) |
| `address`        | Not rendered yet                                   |

Today the contact form is the only contact channel. Contact details are not shown on any page yet. Showing them on the contact page or in the footer is a small, separate change, best designed once the real data is known (see `docs/LAUNCH-CHECKLIST.md`).

The privacy and terms drafts also need the legal entity's identity and contact details before they can be finalized. That is a legal task, not a configuration change.

## 4. Adding or editing an article

Articles are Markdown files, one per language:

```text
src/content/insights/en/<english-slug>.md
src/content/insights/es/<spanish-slug>.md
src/content/insights/pt/<portuguese-slug>.md
```

Front matter (validated by `src/content.config.ts`; the build fails on any mismatch):

```yaml
---
title: 'Title of the article' # at least 10 characters
description: One or two sentences, 50–170 characters, used as the meta description.
locale: en # en | es | pt (must match the folder)
translationKey: build-vs-buy # identical in the three language versions
slug: custom-software-vs-off-the-shelf # lowercase letters, digits and hyphens; localized
category: custom-software # see the list below
publishedAt: 2026-12-06 # identical in the three versions
updatedAt: 2027-01-15 # optional; used for <lastmod> and dateModified
author: Valorem Systems # fixed: no individual authors are invented
---
```

Categories: `business-analysis`, `digital-transformation`, `custom-software`, `business-intelligence`, `artificial-intelligence`, `automation`. Their labels are in each dictionary under `insights.categories`.

Body:

- Start with a paragraph, not a heading. The page already renders the title as the only `h1`. Use `##` and `###` for sections.
- Tables are allowed. They become a horizontally scrollable, keyboard-focusable region named after their column headers, so give every table a header row.
- Links: internal links use the localized path, for example `/pt/servicos/`. External links should point to primary sources.
- Images: none today. Before adding one, make sure it is licensed for this use, put it in `public/` (same origin, required by the CSP) and give it meaningful `alt` text in each language.

The unit test (`tests/unit/i18n.test.ts`) fails when:

- an article lacks one of its translations;
- the translations disagree on `category` or `publishedAt`;
- a slug is duplicated;
- an article sits in the wrong language folder.

**Publication dates:** the three current articles carry `publishedAt: 2026-12-06`, the date they were written. Set the real publication date at launch.

**Markdown cache:** rendered articles are cached in `node_modules/.astro/data-store.json`. If a change to the Markdown pipeline (`astro.config.mjs`, `src/markdown/`) does not show up, delete that file and rebuild.

## 5. Adding a page

1. Add the page key and its three slugs to `pageSlugs` in `src/i18n/routes.ts`. Add it to `noindexPages` if search engines must not index it.
2. Add its copy (including `meta.title` and `meta.description`) to the three dictionaries.
3. Create the component in `src/components/pages/` using `BaseLayout`, then render it from `src/pages/[locale]/[...path].astro`.
4. Link it from the navigation or footer if visitors should reach it.
5. Update the route count in `tests/unit/i18n.test.ts` (16 per locale today). Run the full verification. The dist and e2e suites discover pages from `dist/` automatically: axe, overflow, links and hreflang are checked for the new page without extra code.

## 6. Legal pages

`/en/privacy/`, `/en/terms/` and their translations are **drafts pending legal review**. Each one shows a notice saying so. Keep the notice until qualified counsel approves the final text. Do not add compliance claims (GDPR, LGPD, ISO, SOC 2). After each revision, update `legalLastUpdated` in `src/config/site.ts`.

## 7. Replacing the logo and brand assets

The mark is **preliminary** and awaits owner approval (see `docs/DESIGN-SYSTEM.md` §4).

- **On the site**, the mark is inline SVG drawn from `src/components/ui/logo-geometry.ts` by `src/components/ui/Logo.astro`. The colours come from CSS tokens, so it follows the theme. The wordmark "Valorem Systems" is live text in Archivo, not an image.
- **Static files** in `public/` are generated from the same geometry by `scripts/generate-brand-assets.mjs`:
  - `favicon.svg`, `favicon.ico` (16/32/48 px), `apple-touch-icon.png` (180 px)
  - `brand/valorem-systems-mark.svg` (for light backgrounds) and `brand/valorem-systems-mark-reversed.svg` (for dark backgrounds)
  - `brand/valorem-systems-mark-512.png`: the logo referenced by the `Organization` JSON-LD
  - `og/og-en.png`, `og/og-es.png`, `og/og-pt.png`: 1200×630 social preview images with the localized hero slogan

To replace the mark with an approved design:

1. Replace the polygons in `logo-geometry.ts` (40×40 view box), or change `Logo.astro` and the script together if the new mark is not made of polygons.
2. If the brand colours change, update the tokens in `src/styles/global.css` and the mirrored constants (`C`) at the top of `scripts/generate-brand-assets.mjs`.
3. Run `npm run assets:brand`. It needs Playwright's Chromium and stops with an error if a slogan no longer fits the Open Graph image.
4. Review the generated PNGs, run `npm run verify` and commit the regenerated files.

If the owner supplies finished artwork files instead, they can replace the files in `public/` directly, keeping the same names and sizes. In that case do not run `assets:brand` again, because it would overwrite them.
