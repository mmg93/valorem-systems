import { getCollection, type CollectionEntry } from 'astro:content';
import { locales, type Locale } from '../i18n/config';
import { articlePath, pageAlternates, type Alternates } from '../i18n/routes';

export type Article = CollectionEntry<'insights'>;

/** Articles of one locale, newest first (collection order is not guaranteed). */
export async function getArticles(locale: Locale): Promise<Article[]> {
  const all = await getCollection('insights', (entry) => entry.data.locale === locale);
  return all.sort(
    (a, b) =>
      b.data.publishedAt.getTime() - a.data.publishedAt.getTime() ||
      a.data.translationKey.localeCompare(b.data.translationKey),
  );
}

/** Equivalent URLs of an article; falls back to the insights index when a translation is missing. */
export async function articleAlternates(article: Article): Promise<Alternates> {
  const siblings = await getCollection(
    'insights',
    (entry) => entry.data.translationKey === article.data.translationKey,
  );
  const fallback = pageAlternates('insights');
  return Object.fromEntries(
    locales.map((l) => {
      const match = siblings.find((s) => s.data.locale === l);
      return [l, match ? articlePath(l, match.data.slug) : fallback[l]];
    }),
  ) as Alternates;
}

/** Reading time at ~220 words per minute, minimum 1. */
export function readingMinutes(body: string | undefined): number {
  const words = (body ?? '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
