# Security and Privacy

As of 06/12/2026. Scope: the static website in this repository and its Netlify configuration. This is an engineering description, **not** a compliance certification. The site claims no conformity with GDPR, LGPD, SOC 2, ISO 27001 or any other framework.

## 1. Attack surface

| Surface                 | Exposure                                                                                                                   |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Pages                   | Static HTML generated at build time. No server code, database, login, user accounts or user-generated content is rendered. |
| Contact form            | Posts to Netlify Forms. Submissions are stored by Netlify and are never rendered on the site.                              |
| Client scripts          | Four first-party files (theme bootstrap, site navigation, contact form, hero animation). No third-party scripts.           |
| Build-time dependencies | npm packages pinned to exact versions, with `package-lock.json`.                                                           |
| Hosting configuration   | `netlify.toml` (headers, redirects).                                                                                       |

## 2. Content Security Policy

Sent as an HTTP header on every path (`netlify.toml`, `[[headers]] for = "/*"`):

```text
default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self';
connect-src 'self'; manifest-src 'self'; form-action 'self'; frame-ancestors 'none';
base-uri 'self'; object-src 'none'; upgrade-insecure-requests
```

| Directive                                   | Why                                                                                                                                                                                           |
| ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `script-src 'self'`                         | No inline scripts, `eval` or third-party scripts. The theme bootstrap is a static file (`/scripts/theme-init.js`) so it needs no hash or nonce. JSON-LD blocks are data and are not executed. |
| `style-src 'self'`                          | All CSS is external (`build.inlineStylesheets: 'never'`). There are no `style=""` attributes. Scripts set CSS custom properties through the CSSOM, which this directive allows.               |
| `img-src`, `font-src`, `connect-src 'self'` | Images and fonts are self-hosted. The form's `fetch` goes to the same origin.                                                                                                                 |
| `form-action 'self'`                        | Netlify Forms receives the POST on the same origin.                                                                                                                                           |
| `frame-ancestors 'none'`                    | The site cannot be framed (clickjacking). `X-Frame-Options: DENY` covers older browsers.                                                                                                      |
| `base-uri 'self'`, `object-src 'none'`      | Blocks `<base>` hijacking and plugin content.                                                                                                                                                 |
| `upgrade-insecure-requests`                 | Any accidental `http:` subresource is fetched over HTTPS.                                                                                                                                     |

There is no `'unsafe-inline'`, `'unsafe-eval'`, nonce, hash or external host.

How it is enforced:

- **Build output** (`tests/dist`): fails on any inline executable `<script>`, `<style>` element, `style=` attribute, `on*=` handler, cross-origin `src`/`href` resource or remote `url()` in CSS.
- **Browser** (`tests/e2e`): every page is loaded in both themes with the real header from `netlify.toml`, and the test fails on any `securitypolicyviolation` event or console error. One test injects an inline script and checks that it is blocked and reported.

Known consequence: the Netlify Drawer (the review toolbar on deploy previews) is hidden by this policy. See `docs/DEPLOYMENT.md` §5.

**Do not weaken the policy** to make a feature work. Find a same-origin, external-file solution instead. If a third-party service is ever required (analytics, video, maps), it needs the owner's approval, a privacy-policy update and the narrowest possible host allowance.

Reference: [MDN — Content Security Policy (CSP)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP).

## 3. Other response headers

| Header                       | Value                                                                              |
| ---------------------------- | ---------------------------------------------------------------------------------- |
| `Strict-Transport-Security`  | `max-age=31536000` (one year, this host only)                                      |
| `X-Content-Type-Options`     | `nosniff`                                                                          |
| `X-Frame-Options`            | `DENY`                                                                             |
| `Referrer-Policy`            | `strict-origin-when-cross-origin`                                                  |
| `Permissions-Policy`         | `camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()` |
| `Cross-Origin-Opener-Policy` | `same-origin`                                                                      |

Not set, deliberately:

- `X-XSS-Protection`: obsolete; the CSP replaces it.
- `Cross-Origin-Embedder-Policy` and `Cross-Origin-Resource-Policy`: the site uses no cross-origin isolation features, and same-origin resources do not need them.
- CSP `report-uri`/`report-to`: there is no reporting endpoint, and adding one means a third-party service or a function.

### HSTS: owner decision required

The header covers only the exact host that serves it. Two stronger options affect **every subdomain of the owner's domain**, including mail and internal tools:

- `includeSubDomains`: every subdomain must work over HTTPS.
- `preload` (submission to [hstspreload.org](https://hstspreload.org/)): this requires `max-age` of at least one year, `includeSubDomains` and `preload`. Removal from browser lists takes months, so the decision is effectively hard to reverse. Netlify's documentation gives the same warning ([HTTPS (SSL)](https://docs.netlify.com/manage/domains/secure-domains-with-https/https-ssl/)).

Recommendation: keep the current value until the domain's subdomain inventory is known, then decide.

## 4. Cross-site scripting and injection

- All text comes from typed dictionaries and Markdown files in the repository, and is HTML-escaped by Astro.
- The only use of `set:html` is JSON-LD, serialized with `<` escaped as `<` (`src/utils/structured-data.ts`). The data is the site's own.
- Markdown is authored by the team, not by visitors. Any HTML written inside an article is published as written, so review article changes like code.
- Form input is never echoed back into the page. Validation messages come from the dictionaries.
- The Open Graph image generator escapes dictionary text before rendering it. It runs only on a developer machine.

## 5. Privacy posture

| Topic                  | Implementation                                                                                                                                                                                   |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Cookies                | None set by the site.                                                                                                                                                                            |
| Browser storage        | `localStorage` key `vs-theme` (`light` or `dark`) only. It stays in the browser.                                                                                                                 |
| Analytics and trackers | None: no Google Analytics, Meta Pixel, tag managers, session recorders or embedded third-party content.                                                                                          |
| Fonts                  | Self-hosted. No request goes to Google Fonts or another CDN.                                                                                                                                     |
| Contact form data      | Required: name, company, business email, service of interest, project description, consent checkbox. Optional: phone, country. Automatic: page language. Honeypot `bot-field`: empty for humans. |
| Storage of submissions | Netlify Forms (Netlify's infrastructure). Retention, export and deletion must follow the final privacy policy (see `docs/LAUNCH-CHECKLIST.md`).                                                  |
| Spam protection        | Honeypot plus Netlify's Akismet filtering. No reCAPTCHA: it would load third-party scripts and require loosening the CSP.                                                                        |

The privacy policy and terms are **drafts pending legal review**. They describe the behaviour above, but they need counsel's approval, the legal entity's identification and the governing law before launch.

## 6. Dependencies and supply chain

- Every dependency in `package.json` is pinned to an exact version, and `package-lock.json` locks the full tree (497 packages: 200 production, 197 development, 101 optional, 1 peer, as reported by `npm audit` metadata).
- `npm audit`, as of 06/12/2026 21:19 UTC: **0 vulnerabilities** (all dependencies and production only).
- `npm query` found **no package with `preinstall`, `install` or `postinstall` scripts** in the installed tree (06/12/2026).
- Production pages ship only first-party code: Astro components compile to HTML, and the client scripts are the project's own files.
- Recommended: run `npm audit` before each release and update dependencies deliberately (one major version at a time, followed by `npm run verify`). Consider enabling GitHub Dependabot alerts on the repository.

## 7. Secrets and repository hygiene

- No secrets are needed to build or run the site. `.env*` files are git-ignored except `.env.example`, which holds no values.
- Local tool settings (`.claude/settings.local.json`, `.netlify/`) are git-ignored.
- The repository must be treated as public until the owner changes its visibility. Do not commit personal data, client information or credentials.

## 8. Reporting a security issue

No public security contact exists yet, because the company email is pending. Once available, consider publishing `/.well-known/security.txt` (RFC 9116) with that address.
