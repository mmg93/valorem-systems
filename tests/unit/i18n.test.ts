import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { locales, type Locale } from '../../src/i18n/config';
import en from '../../src/i18n/dictionaries/en';
import es from '../../src/i18n/dictionaries/es';
import pt from '../../src/i18n/dictionaries/pt';
import {
  noindexPages,
  pagePath,
  pageSlugs,
  serviceIds,
  servicePath,
  type PageKey,
} from '../../src/i18n/routes';

type Leaf = { path: string; value: string };

/** Flattens a dictionary into its string leaves, keyed by a dotted path. */
function leaves(node: unknown, path = ''): Leaf[] {
  if (typeof node === 'string') return [{ path, value: node }];
  if (Array.isArray(node)) return node.flatMap((item, i) => leaves(item, `${path}[${i}]`));
  if (node && typeof node === 'object') {
    return Object.entries(node).flatMap(([key, value]) =>
      leaves(value, path ? `${path}.${key}` : key),
    );
  }
  throw new Error(`Unexpected value at ${path}: ${String(node)}`);
}

const placeholders = (text: string) => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

const reference = leaves(en);
const translations = { es, pt } as const;

describe('dictionaries', () => {
  it('English has no empty strings', () => {
    expect(reference.filter((l) => l.value.trim() === '').map((l) => l.path)).toEqual([]);
  });

  for (const [locale, dictionary] of Object.entries(translations)) {
    describe(locale, () => {
      const translated = leaves(dictionary);
      const byPath = new Map(translated.map((l) => [l.path, l.value]));

      it('has exactly the same keys and array lengths as English', () => {
        expect(translated.map((l) => l.path)).toEqual(reference.map((l) => l.path));
      });

      it('has no empty strings', () => {
        expect(translated.filter((l) => l.value.trim() === '').map((l) => l.path)).toEqual([]);
      });

      it('keeps every {placeholder} of the English text', () => {
        const mismatches = reference
          .filter(
            (l) => placeholders(l.value).join() !== placeholders(byPath.get(l.path) ?? '').join(),
          )
          .map((l) => l.path);
        expect(mismatches).toEqual([]);
      });

      it('is actually translated (only names and shared terms may match English)', () => {
        const identical = reference
          .filter((l) => byPath.get(l.path) === l.value)
          .map((l) => `${l.path} = ${l.value}`);
        // Brand names, "Business intelligence" etc. can legitimately match; keep the list short.
        expect(identical.length, identical.join('\n')).toBeLessThanOrEqual(10);
      });
    });
  }
});

describe('routes', () => {
  const publicPages = (Object.keys(pageSlugs) as PageKey[]).filter((key) => key !== 'notFound');
  const urls = locales.flatMap((locale: Locale) => [
    ...publicPages.map((key) => pagePath(locale, key)),
    ...serviceIds.map((id) => servicePath(locale, id)),
  ]);

  it('produces 16 pages per locale (48 URLs), all unique', () => {
    expect(publicPages.length + serviceIds.length).toBe(16);
    expect(urls).toHaveLength(48);
    expect(new Set(urls).size).toBe(48);
  });

  it('uses lowercase ASCII slugs with a locale prefix and trailing slash', () => {
    for (const url of urls) expect(url).toMatch(/^\/(en|es|pt)\/([a-z0-9-]+\/)*$/);
  });

  it('marks the confirmation and error pages as noindex', () => {
    expect([...noindexPages].sort()).toEqual(['notFound', 'thankYou']);
  });
});

describe('insights articles', () => {
  const root = join(process.cwd(), 'src/content/insights');
  const articles = locales.flatMap((locale) =>
    readdirSync(join(root, locale))
      .filter((file) => file.endsWith('.md'))
      .map((file) => {
        const text = readFileSync(join(root, locale, file), 'utf8');
        const field = (name: string) =>
          text.match(new RegExp(`^${name}: ?'?(.+?)'?$`, 'm'))?.[1] ?? '';
        return {
          folder: locale,
          file,
          locale: field('locale'),
          slug: field('slug'),
          key: field('translationKey'),
          category: field('category'),
          publishedAt: field('publishedAt'),
        };
      }),
  );

  it('stores each article in the folder of its locale', () => {
    for (const a of articles) expect(a.locale, a.file).toBe(a.folder);
  });

  it('has every article in all three languages, with matching metadata', () => {
    const keys = [...new Set(articles.map((a) => a.key))];
    expect(keys.length).toBeGreaterThanOrEqual(3);
    for (const key of keys) {
      const versions = articles.filter((a) => a.key === key);
      expect(versions.map((a) => a.locale).sort(), key).toEqual(['en', 'es', 'pt']);
      expect(new Set(versions.map((a) => a.category)).size, key).toBe(1);
      expect(new Set(versions.map((a) => a.publishedAt)).size, key).toBe(1);
    }
  });

  it('uses unique slugs within each locale', () => {
    for (const locale of locales) {
      const slugs = articles.filter((a) => a.locale === locale).map((a) => a.slug);
      expect(new Set(slugs).size).toBe(slugs.length);
    }
  });
});
