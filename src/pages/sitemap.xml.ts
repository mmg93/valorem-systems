/**
 * International XML sitemap with reciprocal hreflang alternates.
 * Built from the same sources as the routes: the slug map, the service list and the
 * insights collection. Pages marked noindex (thank-you, 404) are excluded.
 * Spec: https://www.sitemaps.org/protocol.html
 * hreflang in sitemaps: https://developers.google.com/search/docs/specialty/international/localized-versions#sitemap
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { defaultLocale, localeMeta, locales, type Locale } from '../i18n/config';
import {
  articlePath,
  noindexPages,
  pageAlternates,
  pageSlugs,
  serviceAlternates,
  serviceIds,
  type Alternates,
  type PageKey,
} from '../i18n/routes';

/** One page in every language it exists in. */
type Group = Partial<Record<Locale, { path: string; lastmod?: Date }>>;

const escapeXml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const fromPaths = (paths: Alternates): Group =>
  Object.fromEntries(locales.map((l) => [l, { path: paths[l] }]));

export const GET: APIRoute = async ({ site }) => {
  if (!site) throw new Error('`site` must be set in astro.config.mjs to build the sitemap.');
  const abs = (path: string) => escapeXml(new URL(path, site).href);

  const groups: Group[] = [
    ...(Object.keys(pageSlugs) as PageKey[])
      .filter((key) => !noindexPages.includes(key))
      .map((key) => fromPaths(pageAlternates(key))),
    ...serviceIds.map((id) => fromPaths(serviceAlternates(id))),
  ];

  // Articles: group the language versions that actually exist by translationKey.
  const byKey = new Map<string, Group>();
  for (const article of await getCollection('insights')) {
    const { translationKey, locale, slug, publishedAt, updatedAt } = article.data;
    const group = byKey.get(translationKey) ?? {};
    group[locale] = { path: articlePath(locale, slug), lastmod: updatedAt ?? publishedAt };
    byKey.set(translationKey, group);
  }
  groups.push(...byKey.values());

  const urls = groups.flatMap((group) => {
    // The language versions of this page, in locale order.
    const versions = locales.flatMap((locale) => {
      const version = group[locale];
      return version ? [{ locale, ...version }] : [];
    });
    const links = versions.map(
      ({ locale, path }) =>
        `<xhtml:link rel="alternate" hreflang="${localeMeta[locale].lang}" href="${abs(path)}"/>`,
    );
    const fallback = group[defaultLocale];
    if (fallback) {
      links.push(`<xhtml:link rel="alternate" hreflang="x-default" href="${abs(fallback.path)}"/>`);
    }
    const alternates = links.join('');
    return versions.map(({ path, lastmod }) => {
      const date = lastmod ? `<lastmod>${lastmod.toISOString().slice(0, 10)}</lastmod>` : '';
      return `<url><loc>${abs(path)}</loc>${date}${alternates}</url>`;
    });
  });

  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
    urls.join('\n') +
    '\n</urlset>\n';

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
