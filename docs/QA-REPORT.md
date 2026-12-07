# QA Report

Results measured on the final build in the development container, between 06/12/2026 and 07/12/2026 (UTC). Every figure below comes from a tool run, and the command is given so it can be reproduced. Checks on the live site at Netlify (07/12/2026) are in §10. What remains unverified is listed in §9.

**Environment:** Linux container, Node.js 22.23.5, npm, Chromium 158.0.8127.88 (Chrome for Testing, used by Playwright 1.63.0 and Lighthouse 13.7.0), axe-core 4.14.1.

## 1. Summary

| Area                                    | Result                                                                                                                                  | Status                        |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| Type check (`astro check`, 74 files)    | 0 errors, 0 warnings, 0 hints                                                                                                           | Passed                        |
| Lint (ESLint) / format (Prettier)       | 0 problems / all files formatted                                                                                                        | Passed                        |
| Unit tests (Vitest)                     | 15 / 15                                                                                                                                 | Passed                        |
| Build                                   | 62 HTML files + `sitemap.xml` + `robots.txt`                                                                                            | Passed                        |
| Built-output tests (Vitest)             | 22 / 22                                                                                                                                 | Passed                        |
| End-to-end tests (Playwright, Chromium) | 146 / 146; stress run 292 / 292 (2 repeats, 4 workers)                                                                                  | Passed                        |
| Accessibility (axe, WCAG 2.0–2.2 A/AA)  | 0 violations on 61 pages × 2 themes                                                                                                     | Passed (automated scope only) |
| CSP violations in the browser           | 0 on all pages, both themes                                                                                                             | Passed                        |
| Horizontal overflow, 320–2560 px        | 0 pages overflow at any of 10 widths                                                                                                    | Passed                        |
| Lighthouse (lab, local)                 | Accessibility, Best Practices, SEO: 100 on all 5 combinations. Performance: 100 on 4; home-mobile median 100 over 5 runs (range 99–100) | Passed (lab only)             |
| `npm audit`                             | 0 vulnerabilities                                                                                                                       | Passed                        |
| Netlify production behaviour            | Redirects, headers, 404s, caching and SEO URLs as expected. axe: 0 violations from the site, 2 per page inside Netlify's badge (§10)    | Passed; badge issue open      |
| Firefox, Safari/WebKit, real devices    | Not tested                                                                                                                              | **Pending**                   |
| Screen reader                           | Not tested                                                                                                                              | **Pending**                   |

## 2. Static checks and build

```bash
npm run check && npm run lint && npm run format:check && npm run test && npm run build && npm run test:dist
```

The build produces 62 HTML files:

- 48 localized pages (16 per language);
- 9 article pages (3 articles × 3 languages);
- 3 localized 404 pages, plus the `/404.html` fallback;
- the root `/index.html` redirect.

The sitemap lists 54 URLs: 45 indexable pages and 9 articles. `docs/ARCHITECTURE.md` §1 shows the reconciliation.

## 3. Unit and built-output tests

**Unit** (`tests/unit/i18n.test.ts`, 15 tests):

- `es` and `pt` have the same keys and array lengths as `en`;
- no empty strings, and `{placeholders}` are preserved;
- at most 10 strings are identical to English (the brand name and similar);
- 16 routes per locale, 48 unique URLs, valid slugs;
- the noindex set is exactly the thank-you and 404 pages;
- each article exists in three languages with matching category and date.

**Built output** (`tests/dist/site.test.ts`, 21 tests). Key checks were confirmed to fail when their condition was deliberately broken (06/12/2026).

- **Every page:** one `<title>`, a description of 30–200 characters, exactly one `h1`, `lang` matching the URL prefix, a self-referencing canonical, and reciprocal `hreflang` (`en`, `es`, `pt-BR`, `x-default`). JSON-LD parses with `@context` `https://schema.org`.
- **Noindex pages:** they are noindex and have no canonical or alternate links.
- **CSP compatibility:** no inline executable script, `<style>`, `style=` or `on*=`. All resources come from the same origin, and CSS has no remote `url()`.
- **Links:** every internal `href`, `src` and `action` resolves to a built file, every `#fragment` exists, and there are no external links.
- **Contact form:** in all 3 languages it has Netlify attributes, a honeypot, a localized `action`, identical field sets and the required flags.
- **Sitemap and robots:** the sitemap equals the set of indexable pages, and `robots.txt` points to the sitemap.
- **`netlify.toml`:** publish directory, Node version equal to `.nvmrc`, redirects, and CSP and header strictness.

## 4. End-to-end tests (Playwright)

```bash
npm run build && npx playwright test
```

Result: 146 passed in 1.6 minutes (`npm run verify`, 07/12/2026 00:41 UTC, final code). Stress run: the full suite twice with 4 parallel workers (`npx playwright test --repeat-each=2 --workers=4`) passed 292/292, with no errors logged.

Every response gets the production headers from `netlify.toml`. `upgrade-insecure-requests` is removed because the local preview uses HTTP.

| Suite                  | Tests | What is checked                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ---------------------- | ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pages.spec.ts`        | 122   | Each of 61 pages in the dark and light themes: HTTP 200, correct theme, **zero axe violations** (tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`), zero console errors, page errors or CSP violations. Reduced motion is on so that every element is in its final state.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `interactions.spec.ts` | 14    | The CSP blocks and reports an injected inline script. The theme toggle persists, and the saved theme is already applied when `<body>` is parsed, so the wrong theme never flashes. The language selector reaches the equivalent page, including articles. The mobile menu works by keyboard, focus moves in and back, and Escape closes it. The mega menu works by keyboard. The skip link moves focus to `main`. Form: the focused error summary with 6 items, `aria-invalid`, the email format message, summary links that focus their fields, and Portuguese messages. A successful URL-encoded submission (`form-name`, empty honeypot, `language`) opens the thank-you page. A network failure keeps the text and announces the error. With reduced motion, no animations run and the diagram is complete; with motion allowed, the diagram animates. Without JavaScript, the content, navigation list and native form (`action`, `required`) work. |
| `layout.spec.ts`       | 10    | At 320, 375, 390, 430, 768, 1024, 1280, 1440, 1920 and 2560 px, on all 61 pages: no horizontal scroll, and no text box outside the viewport. Scrollable tables and visually hidden text are excluded.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |

## 5. Accessibility

- **Automated:** axe-core 4.14.1 reported 0 violations on 61 pages × 2 themes, including colour contrast in each theme.
- **Covered by tests:** keyboard operation of the menus and the form, focus management, the skip link, reduced motion and the no-JS fallback.
- **Built into the code but not checked by a person:**
  - visible focus styles (`:focus-visible`);
  - target sizes: header and navigation controls are at least 44 px tall. A Playwright measurement (07/12/2026, 4 pages at 390 and 1440 px) found only two interactive elements under 24×24 px. The first is the consent checkbox (20×20 px), which meets WCAG 2.5.8 through the spacing exception: a 12 px gap separates it from its label. The second is the inline "Privacy Policy" link in the consent sentence, which is covered by the inline exception;
  - accessible names for icon buttons;
  - labelled scrollable table regions;
  - `aria-current` for the current page and language;
  - error messages linked to their fields through `aria-describedby`, added by the form script.
- **Limits:** automated tools find only part of WCAG failures. **Pending:** a manual review with a screen reader (NVDA + Firefox, VoiceOver + Safari), 200% and 400% zoom checks, and a review of reading order and copy clarity by a person.

## 6. Performance (Lighthouse, lab)

Lighthouse 13.7.0 ran against `astro preview` on `localhost:4321`. Mobile runs used the default simulated throttling: 150 ms RTT, about 1.6 Mbps and a 4× CPU slowdown, on a 412×823 screen. Desktop runs used `--preset=desktop`. Final build, 07/12/2026 between 00:44 and 00:46 UTC. Home-mobile ran 5 times and the table shows the median of each value, with the range below. The other configurations ran once each.

| Page (locale)                                                   | Device  | Perf | A11y | Best pr. | SEO | FCP   | LCP   | TBT   | CLS   | Requests | Transfer  |
| --------------------------------------------------------------- | ------- | ---- | ---- | -------- | --- | ----- | ----- | ----- | ----- | -------- | --------- |
| Home `/en/` (median of 5)                                       | Mobile  | 100  | 100  | 100      | 100 | 1.1 s | 1.1 s | 67 ms | 0.011 | 10       | 223.4 KiB |
| Home `/en/`                                                     | Desktop | 100  | 100  | 100      | 100 | 0.3 s | 0.3 s | 0 ms  | 0     | 10       | 223.4 KiB |
| Service `/en/services/custom-software/`                         | Mobile  | 100  | 100  | 100      | 100 | 0.9 s | 0.9 s | 50 ms | 0.011 | 8        | 162.7 KiB |
| Contact `/es/contacto/`                                         | Mobile  | 100  | 100  | 100      | 100 | 1.0 s | 1.0 s | 40 ms | 0.015 | 9        | 163.3 KiB |
| Article `/pt/artigos/software-customizado-ou-solucoes-prontas/` | Mobile  | 100  | 100  | 100      | 100 | 1.0 s | 1.0 s | 10 ms | 0     | 8        | 162.8 KiB |

Home-mobile, 5 runs: Performance 99, 100, 100, 99 and 100; FCP and LCP 1.06–1.11 s; TBT 6–112 ms; CLS 0.011 in every run. The two runs that scored 99 had TBT above 90 ms.

Breakdown for the home page transfer (Lighthouse network records, first home-mobile run; the local preview compresses responses; each value is rounded on its own, so they add up to 223.3 rather than 223.4):

| Resource                                                        | Transfer      |
| --------------------------------------------------------------- | ------------- |
| HTML document                                                   | 15.7 KiB      |
| CSS (2 files)                                                   | 15.0 KiB      |
| JavaScript (3 files, including the theme bootstrap)             | 2.9 KiB       |
| Fonts (3 WOFF2 files: Archivo, Source Serif 4 roman and italic) | 189.0 KiB     |
| Favicon                                                         | 0.7 KiB       |
| **Total**                                                       | **223.4 KiB** |

Fonts are 84.6% of the home page transfer (189.0 of 223.4 KiB).

Built asset sizes (`dist/`, gzip level 9 measured locally):

| File                   | Size (raw) | Size (gzip) |
| ---------------------- | ---------- | ----------- |
| CSS files (2)          | 76.6 KiB   | 14.3 KiB    |
| Site navigation script | 2.1 KiB    | 0.9 KiB     |
| Contact form script    | 3.0 KiB    | 1.4 KiB     |
| Hero sequence script   | 1.5 KiB    | 0.8 KiB     |
| Theme bootstrap script | 0.4 KiB    | 0.3 KiB     |

The 15 WOFF2 subsets total 562.6 KiB on disk. A page downloads only the subsets its characters need: 3 files on the English home page, 2 on the others measured.

Interpretation and limits:

- **Variance:** the container is shared, so main-thread timing varies between runs, as the home-mobile range shows. Earlier runs on 06/12/2026 and 07/12/2026, on intermediate builds, gave the same picture: every score 100, with home-mobile LCP between 1.1 and 1.5 s.
- **INP** cannot be measured in the lab. TBT (0–50 ms) is the lab proxy.
- **Field data** (Core Web Vitals from real users) will exist only after launch and enough traffic. It may differ from these figures, depending on the network and CDN.

## 7. Security checks

- **CSP:** the header from `netlify.toml` was enforced in every e2e page load, with zero violations. An injected inline script was blocked (see §4).
- **Dependencies:** `npm audit` found 0 vulnerabilities (06/12/2026 21:19 UTC, all dependencies and production only). No installed package has install scripts.
- **Manual review:** `set:html` is used only for escaped JSON-LD. No user input is rendered, no secrets are in the repository, and `.env*` is git-ignored. Details are in `docs/SECURITY.md`.

## 8. Defects found and fixed during QA

| Defect                                                                                                                                                                                                                                                                                                                                                | Fix                                                                                                                         | Verified by                                                                                                |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| At 320 px the header (logo + "Menu" label) was wider than the viewport in all languages                                                                                                                                                                                                                                                               | Below 416 px the menu button shows the icon only (it keeps its accessible name); smaller wordmark below 384 px              | `layout.spec.ts` at 320/375 px                                                                             |
| The Portuguese `h1` "Desenvolvimento…" overflowed at 320 px                                                                                                                                                                                                                                                                                           | Smaller minimum `h1` size and `overflow-wrap: break-word` on headings                                                       | `layout.spec.ts`                                                                                           |
| Wide Markdown tables in articles overflowed on phones                                                                                                                                                                                                                                                                                                 | Markdown plugin wraps tables in a focusable, labelled, horizontally scrollable region                                       | `layout.spec.ts`, axe                                                                                      |
| The language selector's `hreflang` attribute made a test misread pages as having alternate links                                                                                                                                                                                                                                                      | The test now checks only `<link rel=canonical/alternate>`                                                                   | Mutation check                                                                                             |
| Type mismatch: two copies of `playwright-core` (1.63.0 and 1.65.2) broke `astro check` in the test files                                                                                                                                                                                                                                              | `playwright-core` pinned to 1.63.0 as a dev dependency (single copy)                                                        | `astro check`: 0 errors                                                                                    |
| The `<meta name="generator">` tag exposed the framework version                                                                                                                                                                                                                                                                                       | Removed                                                                                                                     | Built HTML                                                                                                 |
| Intermittent page error in Chromium when a link was followed during the 220 ms cross-page fade: "Transition was aborted because of invalid state. ViewTransition opt-in disabled". It failed the language test in 22 of 40 repeated runs. The browser created the transition and aborted it before page code could see it, so it could not be handled | Removed the decorative cross-document View Transition (`@view-transition` in `global.css`). Pages now change without a fade | No transition error in 40 repeats of the language test; interaction suite 210/210; full stress run 292/292 |
| Test-harness race: `route.fulfill` threw "Fetch response has been disposed" when a page navigated away while a request was in flight (1 in 40 repeats)                                                                                                                                                                                                | The header-injecting fixture ignores responses abandoned by navigation or test teardown; any other error still fails        | Interaction suite 210/210 (15 repeats, 4 workers)                                                          |

## 9. Pending verification (requires deployment or other tools)

| Check                                                    | How                                                                             |
| -------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Netlify delivers `contact` submissions and notifications | Real submission in each language, with and without JavaScript                   |
| `robots.txt` on a deploy preview is `Disallow: /`        | Open a preview's `robots.txt` once the repository is linked                     |
| TLS certificate of `www.valorem.systems`                 | Netlify → Domain management → HTTPS, or the browser's certificate viewer        |
| Firefox, Safari (macOS/iOS), Edge, Android Chrome        | Manual pass on the key pages, or add Playwright projects for Firefox and WebKit |
| Screen readers, zoom, reading order                      | Manual accessibility review (§5)                                                |
| Social previews (Open Graph image and text per language) | The sharing debuggers of the target platforms, after deployment                 |
| Field Core Web Vitals                                    | PageSpeed Insights / Search Console, weeks after launch                         |

## 10. Live site on Netlify

Checked on 07/12/2026 between 14:50 and 15:15 UTC, on production deploy `6b16cb19e86e563ed3f9b402` (published 15:05:10 UTC). Requests went through the development environment's HTTPS proxy, using `curl` and Chromium 158 (Playwright 1.63.0, axe-core 4.14.1).

| Check                                   | Result                                                                                                                                         |
| --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `https://valorem-systems.netlify.app/*` | 301 to the same path on `https://www.valorem.systems`, query string kept (root, a page, a query string and `robots.txt` tried)                 |
| `https://valorem.systems/*`             | 301 to the same path on `https://www.valorem.systems`                                                                                          |
| `http://` requests                      | 301 to `https://`                                                                                                                              |
| `https://www.valorem.systems/`          | 301 to `/en/`                                                                                                                                  |
| Security headers on `/en/`              | As in `netlify.toml`: CSP, HSTS `max-age=31536000`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, COOP |
| Localized 404s                          | 404 with the matching `lang` for unknown paths under `/es/`, `/pt/`, `/en/`; English for other prefixes                                        |
| `/_astro/` CSS and fonts                | `public, max-age=31536000, immutable`                                                                                                          |
| SEO URLs                                | Canonical, hreflang, Open Graph, JSON-LD, `robots.txt` and the 54 sitemap URLs use `https://www.valorem.systems`                               |
| HTML                                    | Identical to the local build, apart from a script that Netlify appends (below)                                                                 |
| Contact form                            | `contact` registered (10 fields, honeypot on). A POST with the honeypot filled returned the thank-you page and was discarded (0 submissions)   |
| Browser: 61 pages × 2 themes            | 122 loads: all `200`, correct theme, no console error from the site                                                                            |
| axe (WCAG 2.0–2.2 A/AA)                 | 0 violations from the site. 244 violations (2 per load) inside Netlify's badge frame: `color-contrast` and `target-size`                       |

**Netlify's "Powered by Netlify" badge.** On the Free plan, Netlify appends `<script async src="/.netlify/scripts/hud?variant=public">` to every page. The script adds an iframe whose content uses an inline style and an inline script. The CSP blocks both, so the badge is never visible. It still has these effects on every page:

- 2 console errors (CSP);
- invisible keyboard focus stops: in 80 Tab presses, focus entered the hidden frame 5 times, at both 1280 px and 390 px;
- the 2 axe violations above.

It does not intercept clicks: the frame is clipped to zero size. With that script blocked, no CSP violation remained (7 pages × 2 themes, on the first deploy). Fix: the owner turns the badge off (`docs/LAUNCH-CHECKLIST.md` §4). Weakening the CSP to let it run is not an option (`docs/SECURITY.md` §2).
