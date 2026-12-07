# Launch Checklist

Everything that must happen before the site goes live, grouped by who acts. Items marked **Owner** need information or decisions only the company can provide. Nothing here has been done yet unless it is marked ✅.

## 1. Pending business information

`src/config/site.ts` refers to this section. Until a value is provided, it stays `null` and nothing that depends on it is shown.

| Item                                   | Owner action                                                       | Where it goes                                          |
| -------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------ |
| Registered legal name                  | Provide                                                            | `company.legalName`; legal pages                       |
| Public contact email                   | Provide (a role address such as contact@…)                         | `company.email`; legal pages; optional `security.txt`  |
| Phone number                           | Provide, if it should be public                                    | `company.phone`                                        |
| Registered address                     | Provide, if required by law or wanted                              | `company.address`; legal pages                         |
| Founding date                          | Provide, if it should be public                                    | `company.foundingDate`                                 |
| Official social profiles               | Provide real, active URLs only                                     | `company.socialProfiles` (footer + JSON-LD)            |
| Production domain                      | ✅ Confirmed: `https://www.valorem.systems`                        | Netlify primary domain + `SITE_URL`                    |
| Display of contact details on the site | Decide whether email or phone appear on the contact page or footer | A small new component (see `docs/CONTENT-GUIDE.md` §3) |

## 2. Approvals of preliminary content (Owner)

These are proposals written by the development team from the master prompt. None is approved.

- [ ] **Business lines:** the six services and their descriptions: Business & Technology Consulting, Custom Software Development, Business Process Automation, Artificial Intelligence & Intelligent Solutions, Data Analytics & Business Intelligence, and Systems Integration & Architecture.
- [ ] **Slogans:** "Business First. Technology With Purpose." and the translations "Primero el negocio. Tecnología con propósito." and "Primeiro o negócio. Tecnologia com propósito."
- [ ] **Mission, vision, values, approach and methodology,** in all three languages.
- [ ] **The sentence on the About page,** "Valorem comes from Latin and refers to value, as in the expression ad valorem…", and its translations.
- [ ] **The three articles** (content and publication dates). All carry `publishedAt: 2026-12-06`; set the real date (see `docs/CONTENT-GUIDE.md` §4).
- [ ] **Brand identity:** logo mark, palette and typography (`docs/DESIGN-SYSTEM.md`). If the logo changes, follow `docs/CONTENT-GUIDE.md` §7.
- [ ] **Social preview images** (`public/og/og-*.png`).
- [ ] **Native-speaker review** of the Spanish (neutral, formal "usted") and Brazilian Portuguese ("você") texts.

## 3. Legal (Owner + qualified counsel)

- [ ] Review and finalize the **Privacy Policy** and **Terms of Use** in all three languages. The texts are drafts and display a "pending legal review" notice.
- [ ] Identify the data controller (legal entity, address, contact) and the governing law and jurisdiction.
- [ ] Confirm the lawful basis, retention period and deletion process for contact-form data stored by Netlify Forms, and whether a data processing agreement with Netlify is needed.
- [ ] Confirm whether data transfers outside the visitor's country (Netlify infrastructure) need disclosure.
- [ ] After approval: remove the draft notice from the dictionaries and update `legalLastUpdated` in `src/config/site.ts`.
- [ ] Do not add compliance claims (GDPR, LGPD, ISO, SOC 2) unless counsel confirms them.

## 4. Repository and Netlify setup

- [ ] **Owner:** authorize the commit and push of this work, then merge it into `main` through a reviewed pull request.
- [ ] Decide the repository's visibility. Treat it as public until then: no confidential data in commits.
- ✅ Netlify project `valorem-systems` created (07/12/2026).
- [ ] Link the Netlify project to the GitHub repository so that every push deploys (`docs/DEPLOYMENT.md` §2). Until then, deploys are uploads.
- ✅ **Form detection** enabled and the site deployed. The `contact` form is registered (07/12/2026).
- [ ] Add an **email notification** for the `contact` form.
- ✅ **Custom domain** connected: `www.valorem.systems` is the primary domain, and `valorem.systems` redirects to it. HTTP redirects to HTTPS (checked 07/12/2026).
- [ ] Check the certificate details under Domain management → HTTPS. They could not be inspected from the development environment.
- ✅ **`SITE_URL`** set to `https://www.valorem.systems`, and the site redeployed (07/12/2026).
- ✅ `valorem-systems.netlify.app` redirects (301) to the production domain (`netlify.toml`).
- [ ] **Owner decision:** keep the production domain out of search results until the content is approved, or not (`docs/DEPLOYMENT.md` §8).
- [ ] **Owner decision:** the "Powered by Netlify" badge. On the Free plan, Netlify injects it into every page. The CSP blocks its styles and script, so it stays invisible, but on every page it adds 2 console errors and invisible keyboard focus stops (focus entered it 5 times in 80 Tab presses), and axe reports 2 serious violations inside it (07/12/2026). Turn it off under Project configuration → General → Powered by Netlify badge. If the setting is locked, a paid plan is needed.
- [ ] **Owner decision:** HSTS `includeSubDomains` / `preload` (`docs/SECURITY.md` §3).
- [ ] Optional: enable GitHub Dependabot alerts.

## 5. Verification on the live site

Follow `docs/DEPLOYMENT.md` §6, then:

- ✅ Headers, redirects, localized 404s, asset caching and SEO URLs confirmed on `www.valorem.systems` (07/12/2026, `docs/QA-REPORT.md` §10).
- [ ] One real form submission per language, plus one without JavaScript, received in Netlify and by email. Check the Spam list too.
- [ ] `robots.txt` on a deploy preview: `Disallow: /`. Production (`Allow: /`) was confirmed on 07/12/2026.
- [ ] Manual check on Safari (iOS and macOS), Firefox and Android Chrome. Only Chromium was tested automatically.
- [ ] Manual accessibility pass: screen reader, 200% zoom and keyboard-only navigation (`docs/QA-REPORT.md` §5).
- [ ] Social sharing preview in each language.
- [ ] Sitemap (`/sitemap.xml`) submitted in Google Search Console ([Build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)). Hreflang errors reviewed after indexing.
- [ ] [PageSpeed Insights](https://pagespeed.web.dev/) run on the home page and one service page.

## 6. After launch

- [ ] Review Core Web Vitals field data once it is available.
- [ ] Run `npm audit` and `npm run verify` before each release; update dependencies deliberately.
- [ ] Export and delete form submissions according to the final privacy policy.
- [ ] Any new tracking tool, embed or third-party script needs the owner's approval, a privacy-policy update and a CSP review (`docs/SECURITY.md` §2).

## Completed by the development team ✅

- ✅ Site implemented in three languages: 48 localized pages, 9 article pages and localized 404 pages (`docs/ARCHITECTURE.md` §1).
- ✅ Security headers and a strict CSP in `netlify.toml`, verified locally in the browser (`docs/QA-REPORT.md`).
- ✅ Automated tests: 15 unit, 22 built-output and 146 end-to-end, all passing.
- ✅ Lighthouse lab scores (local, 07/12/2026): Accessibility, Best Practices and SEO 100 on all 5 page × device combinations; Performance 99–100 (home on mobile: median 100 of 5 runs).
- ✅ Documentation: README, CLAUDE.md and `docs/`.
