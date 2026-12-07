# Deployment (Netlify)

The site is a static build: `npm run build` → `dist/`. Netlify serves it and applies `netlify.toml` (build settings, redirects, security headers) and Netlify Forms. No functions, edge functions, adapters or build plugins are used.

> **Status as of 07/12/2026.** Netlify project `valorem-systems`; production domain `https://www.valorem.systems`. The project is **not linked to the GitHub repository**: production deploys so far were uploads made by the development team, and a push does not deploy. To deploy on every push, link the repository (§2, step 1). Form delivery to the owner has not been tested yet (§6).

Links were checked against a web search index as of 06/12/2026. The pages themselves could not be opened from the development environment. Netlify renames dashboard menus from time to time, so if a label below differs, follow the linked page.

## 1. What `netlify.toml` already configures

| Setting                  | Value                                                                                                                                                                       |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Build command            | `npm run build`                                                                                                                                                             |
| Publish directory        | `dist`                                                                                                                                                                      |
| Node.js                  | `NODE_VERSION = "22.23.5"` (same as `.nvmrc`; Astro 7.4 requires ≥ 22.23.4)                                                                                                 |
| Default-address redirect | `https://valorem-systems.netlify.app/*` → `https://www.valorem.systems/:splat`, 301, forced. Deploy previews and branch deploys use other host names and are not redirected |
| Root redirect            | `/` → `/en/`, 301, forced (because `/index.html` exists as a fallback)                                                                                                      |
| Localized 404 pages      | `/en/*`, `/es/*`, `/pt/*` → `/<locale>/404/` with status 404, only when no file matches                                                                                     |
| Security headers on `/*` | CSP, HSTS (1 year), `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`. See `docs/SECURITY.md`              |
| Cache on `/_astro/*`     | `public, max-age=31536000, immutable` (file names contain a content hash)                                                                                                   |

Settings in `netlify.toml` override the Netlify UI. `[[headers]]` and `[[redirects]]` apply to every deploy context: production, deploy previews and branch deploys. Reference: [File-based configuration](https://docs.netlify.com/build/configure-builds/file-based-configuration/), [Redirects and rewrites](https://docs.netlify.com/manage/routing/redirects/overview/), [Custom headers](https://docs.netlify.com/manage/routing/headers/), [Manage build dependencies](https://docs.netlify.com/build/configure-builds/manage-dependencies/).

Netlify also reads `.nvmrc`. Both files say 22.23.5, and the dist test fails if they differ.

## 2. First deployment (owner, in the Netlify UI)

1. **Create the project** from the GitHub repository (Add new project → Import an existing project → GitHub → `mmg93/valorem-systems`). Leave the build settings empty: `netlify.toml` provides them. Choose the production branch (`main`).
2. **Enable form detection** before the first deploy, or redeploy after enabling it. In the project, open **Forms** and enable form detection; if it was enabled before, the setting is under **Forms → Form detection**. Netlify only registers forms it finds in the HTML of a deploy made while detection is on. Reference: [Forms setup](https://docs.netlify.com/manage/forms/setup/).
3. **Deploy**, then run the checks in §6.
4. **Form notifications:** add an email notification for the `contact` form so submissions reach the owner. Reference: [Form notifications](https://docs.netlify.com/manage/forms/notifications/).
5. **Custom domain:** add the domain under Domain management. Netlify issues and renews a Let's Encrypt certificate automatically. Reference: [HTTPS (SSL)](https://docs.netlify.com/manage/domains/secure-domains-with-https/https-ssl/).
6. **Set `SITE_URL`** (see §3) to the final domain, for example `https://www.example.com` with no trailing slash, then redeploy so canonical URLs, hreflang, Open Graph and the sitemap use it.

## 3. Environment variables

| Variable       | Required    | Set where                                         | Purpose                                                                                                                                                                                                                                      |
| -------------- | ----------- | ------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `SITE_URL`     | Recommended | Netlify UI → environment variables (Builds scope) | Public origin for canonical URLs, hreflang, Open Graph, JSON-LD, sitemap and robots. Not a secret. Set to `https://www.valorem.systems` for all deploy contexts (07/12/2026).                                                                |
| `URL`          | Automatic   | Set by Netlify (read-only)                        | Used when `SITE_URL` is empty. It holds the project's main address (the custom domain once set, otherwise `*.netlify.app`). Reference: [Build environment variables](https://docs.netlify.com/build/configure-builds/environment-variables/) |
| `CONTEXT`      | Automatic   | Set by Netlify (read-only)                        | `robots.txt` allows indexing only when `CONTEXT` is `production` (or unset, for local builds). Deploy previews and branch deploys get `Disallow: /`.                                                                                         |
| `NODE_VERSION` | Set         | `netlify.toml`                                    | Node.js version for the build.                                                                                                                                                                                                               |

No secrets are needed. Never put secrets in `netlify.toml` or in any file in this repository. `.env` files are git-ignored, and `.env.example` documents `SITE_URL` only.

Because canonical URLs come from `SITE_URL` or `URL`, deploy previews point their canonical links at production. Together with `Disallow: /` in their `robots.txt`, this keeps previews out of search results.

## 4. Contact form on Netlify

- The form is in the static HTML of `/en/contact/`, `/es/contacto/` and `/pt/contato/`. All three have `name="contact"`, `data-netlify="true"`, the honeypot `netlify-honeypot="bot-field"` and a hidden `form-name`. Netlify registers one form called `contact`, and the hidden `language` field tells the owner which page was used.
- Submissions post to the localized thank-you page (`/en/thank-you/`, `/es/gracias/`, `/pt/obrigado/`). With JavaScript, the page sends the same URL-encoded data with `fetch` and then opens that page.
- **Spam:** Netlify filters submissions with Akismet, and honeypot failures are rejected. A missing legitimate submission is most often in the **Spam** list. Check there before changing anything. Reference: [Spam filters](https://docs.netlify.com/manage/forms/spam-filters/), [Form submissions](https://docs.netlify.com/manage/forms/submissions/).
- **When testing,** use a real address and a real sentence. Obvious test data such as `test@test.com` is likely to be flagged as spam.
- Submissions are stored by Netlify. Export and delete them periodically according to the privacy policy once it is final.
- Changing a field name in `ContactPage.astro` changes the registered form at the next deploy. Old data stays available through CSV export or the API.

## 5. Deploy previews and the Netlify Drawer

The strict CSP is applied to previews as well, because headers are global. Netlify documents that a CSP restricting `default-src`, `frame-src` or `child-src` hides the **Netlify Drawer**, the review toolbar on deploy previews, unless `app.netlify.com` is allowed. This site's CSP does not allow it, so expect **no Drawer on previews**. Reference: [Troubleshoot the Netlify Drawer](https://docs.netlify.com/deploy/review-deploys/netlify-drawer-for-feedback/troubleshoot-the-netlify-drawer/).

Options:

- (a) **Recommended:** keep the CSP and review previews without the Drawer. You can also turn the Drawer off under Project configuration → Developer settings → Continuous deployment → Collaboration tools ([Netlify Drawer for feedback](https://docs.netlify.com/deploy/review-deploys/netlify-drawer-for-feedback/overview/)).
- (b) Allow `app.netlify.com`. Because `netlify.toml` headers cannot be scoped to previews, this would also weaken production. Only consider it with a per-context `_headers` file generated at build time.

## 6. Verification after each production deploy

The production origin is `https://www.valorem.systems` (the Netlify primary domain, and the value of `SITE_URL`).

Headers on a page:

```bash
curl -sI https://www.valorem.systems/en/
```

Expected: `200`, `content-security-policy: default-src 'self'; …`, `strict-transport-security: max-age=31536000`, `x-frame-options: DENY`, `x-content-type-options: nosniff`, `referrer-policy`, `permissions-policy`, `cross-origin-opener-policy`.

Root redirect:

```bash
curl -sI https://www.valorem.systems/
```

Expected: `301` with `location: /en/` (or the absolute URL).

Netlify's default address and the apex domain:

```bash
curl -sI https://valorem-systems.netlify.app/en/about/
curl -sI https://valorem.systems/en/about/
```

Expected: `301` with `location: https://www.valorem.systems/en/about/` for both. The first comes from `netlify.toml`, the second from Netlify's primary-domain setting.

Localized 404:

```bash
curl -s -o /dev/null -w '%{http_code}\n' https://www.valorem.systems/es/no-existe/
```

Expected: `404`. In a browser, the page is the Spanish 404 page.

Fingerprinted assets are cached for a year:

```bash
curl -sI "https://www.valorem.systems$(curl -s https://www.valorem.systems/en/ | grep -o '/_astro/[^"]*\.css' | head -1)"
```

Expected: `cache-control: public, max-age=31536000, immutable`.

robots.txt in production:

```bash
curl -s https://www.valorem.systems/robots.txt
```

Expected: `Allow: /` and the `Sitemap:` line with the production origin.

Then in a browser:

1. Send one real message from each language's contact page and confirm all three in **Forms → contact** (check the Spam list as well) and in the notification email.
2. Repeat one submission with JavaScript disabled.
3. Open a deploy preview's `/robots.txt` and confirm `Disallow: /`.
4. Run [PageSpeed Insights](https://pagespeed.web.dev/) on `/en/` and one service page. These are lab results on Google's servers. Field data (Core Web Vitals) appears only after enough real traffic.

## 7. Rollback

Deploys are atomic. To go back, open **Deploys**, select an earlier successful deploy and choose **Publish deploy**. With auto-publishing on, the next Git-triggered production deploy replaces the rolled-back version, so revert the faulty commit as well. Reference: [Manage deploys](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/).

## 8. Indexing

The production context allows indexing. `valorem-systems.netlify.app` redirects to the production domain (301, `netlify.toml`), so visitors and search engines are sent to one address.

The production domain itself is indexable. The content is still pending the owner's approval (`docs/LAUNCH-CHECKLIST.md` §2), and the legal pages are drafts. Keeping it out of search results until approval is an owner decision. The options are a temporary `noindex`, which needs a code change and a redeploy, or password protection, which depends on the Netlify plan.
