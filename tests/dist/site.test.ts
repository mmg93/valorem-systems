/**
 * Checks on the production build in dist/ (run `npm run build` first):
 * SEO metadata, hreflang reciprocity, CSP compatibility of the markup, internal links,
 * the Netlify form, the sitemap and the Netlify configuration.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'smol-toml';
import { beforeAll, describe, expect, it } from 'vitest';

const ROOT = process.cwd();
const DIST = join(ROOT, 'dist');

interface Page {
  url: string;
  html: string;
}

function htmlFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(path);
    return entry.name.endsWith('.html') ? [path] : [];
  });
}

const toUrl = (file: string) =>
  file
    .slice(DIST.length)
    .replace(/index\.html$/, '')
    .replace(/\\/g, '/');

/** Opening tags of one element type. */
const tags = (html: string, name: string) =>
  [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, 'gi'))].map((m) => m[0]);
const attr = (tag: string, name: string) => tag.match(new RegExp(`\\s${name}="([^"]*)"`, 'i'))?.[1];
const metaContent = (html: string, key: string) =>
  tags(html, 'meta')
    .filter((t) => attr(t, 'name') === key || attr(t, 'property') === key)
    .map((t) => attr(t, 'content'));

/** Resolves a root-relative URL to the file that would serve it. */
function fileFor(path: string): string {
  const clean = decodeURI(path.split('#')[0]!.split('?')[0]!);
  return join(DIST, clean.endsWith('/') ? `${clean}index.html` : clean);
}

const canonicalOf = (html: string) => {
  const link = tags(html, 'link').find((t) => attr(t, 'rel') === 'canonical');
  return link && attr(link, 'href');
};

let pages: Page[] = [];
let content: Page[] = [];
let origin = '';

/** The HTML of the built page at a URL. */
function htmlOf(url: string): string {
  const page = pages.find((p) => p.url === url);
  if (!page) throw new Error(`${url} was not built.`);
  return page.html;
}

beforeAll(() => {
  if (!existsSync(join(DIST, 'index.html'))) {
    throw new Error('dist/ not found: run `npm run build` before `npm run test:dist`.');
  }
  pages = htmlFiles(DIST).map((file) => ({ url: toUrl(file), html: readFileSync(file, 'utf8') }));
  content = pages.filter((p) => p.url !== '/');
  origin = new URL(canonicalOf(htmlOf('/en/'))!).origin;
});

const isNoindex = (p: Page) => metaContent(p.html, 'robots').some((c) => c?.includes('noindex'));

describe('pages', () => {
  it('builds every page: 3 languages × 20 routes, the root redirect and 404.html', () => {
    expect(pages).toHaveLength(62);
  });

  it('redirects the root to /en/', () => {
    expect(htmlOf('/')).toMatch(/url=\/en\//);
  });

  it('declares the language of the URL prefix', () => {
    const expected: Record<string, string> = { en: 'en', es: 'es', pt: 'pt-BR' };
    for (const p of content) {
      const prefix = p.url === '/404.html' ? 'en' : p.url.split('/')[1]!;
      expect(attr(tags(p.html, 'html')[0]!, 'lang'), p.url).toBe(expected[prefix]);
    }
  });

  it('has one title, one description and exactly one h1', () => {
    for (const p of content) {
      expect(p.html.match(/<title>([^<]+)<\/title>/)?.[1]?.trim(), p.url).toBeTruthy();
      const description = metaContent(p.html, 'description')[0] ?? '';
      expect(description.length, `${p.url} description`).toBeGreaterThanOrEqual(30);
      expect(description.length, `${p.url} description`).toBeLessThanOrEqual(200);
      expect(tags(p.html, 'h1'), p.url).toHaveLength(1);
    }
  });

  it('marks only thank-you and 404 pages as noindex, without canonical or hreflang', () => {
    const noindex = content.filter(isNoindex);
    expect(noindex.map((p) => p.url).sort()).toEqual(
      [
        '/404.html',
        '/en/404/',
        '/es/404/',
        '/pt/404/',
        '/en/thank-you/',
        '/es/gracias/',
        '/pt/obrigado/',
      ].sort(),
    );
    for (const p of noindex) {
      const seoLinks = tags(p.html, 'link').filter((t) =>
        ['canonical', 'alternate'].includes(attr(t, 'rel') ?? ''),
      );
      expect(seoLinks, p.url).toEqual([]);
    }
  });

  it('has a self-referencing canonical and reciprocal hreflang on indexable pages', () => {
    const alternatesOf = (p: Page) =>
      Object.fromEntries(
        tags(p.html, 'link')
          .filter((t) => attr(t, 'rel') === 'alternate' && attr(t, 'hreflang'))
          .map((t) => [attr(t, 'hreflang')!, attr(t, 'href')!]),
      );
    const byUrl = new Map(content.map((p) => [origin + p.url, p]));
    for (const p of content.filter((page) => !isNoindex(page))) {
      const canonical = canonicalOf(p.html);
      expect(canonical, p.url).toBe(origin + p.url);
      const alternates = alternatesOf(p);
      expect(Object.keys(alternates).sort(), p.url).toEqual(['en', 'es', 'pt-BR', 'x-default']);
      expect(Object.values(alternates), p.url).toContain(canonical);
      for (const [lang, href] of Object.entries(alternates)) {
        const target = byUrl.get(href);
        expect(target, `${p.url} → ${lang} ${href}`).toBeDefined();
        expect(alternatesOf(target!), `${href} does not link back`).toEqual(alternates);
      }
    }
  });

  it('references Open Graph images and icons that exist', () => {
    for (const p of content) {
      const image = metaContent(p.html, 'og:image')[0]!;
      expect(existsSync(fileFor(new URL(image).pathname)), `${p.url} og:image`).toBe(true);
    }
    for (const icon of ['/favicon.ico', '/favicon.svg', '/apple-touch-icon.png']) {
      expect(existsSync(fileFor(icon)), icon).toBe(true);
    }
  });

  it('contains valid JSON-LD', () => {
    for (const p of content) {
      const blocks = [
        ...p.html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g),
      ];
      for (const [, json] of blocks) {
        const data = JSON.parse(json!) as { '@context'?: string };
        expect(data['@context'], p.url).toBe('https://schema.org');
      }
    }
  });
});

describe('content security policy compatibility', () => {
  it('has no inline executable scripts, inline styles or event handlers', () => {
    for (const p of pages) {
      for (const script of tags(p.html, 'script')) {
        const ok = attr(script, 'src') || attr(script, 'type') === 'application/ld+json';
        expect(ok, `${p.url}: ${script}`).toBeTruthy();
      }
      expect(p.html, p.url).not.toMatch(/<style[\s>]/i);
      expect(p.html, p.url).not.toMatch(/\sstyle="/i);
      expect(p.html, p.url).not.toMatch(/\son[a-z]+="/i);
    }
  });

  it('loads every resource from this origin', () => {
    for (const p of pages) {
      const sources = [...p.html.matchAll(/\s(?:src|srcset)="([^"]+)"/g)].map((m) => m[1]!);
      const linked = tags(p.html, 'link')
        .filter((t) =>
          ['stylesheet', 'preload', 'icon', 'apple-touch-icon'].includes(attr(t, 'rel')!),
        )
        .map((t) => attr(t, 'href')!);
      for (const url of [...sources, ...linked]) {
        expect(url.startsWith('/') && !url.startsWith('//'), `${p.url}: ${url}`).toBe(true);
      }
    }
  });

  it('self-hosts fonts (no remote URLs in the CSS)', () => {
    const css = readdirSync(join(DIST, '_astro')).filter((f) => f.endsWith('.css'));
    expect(css.length).toBeGreaterThan(0);
    for (const file of css) {
      expect(readFileSync(join(DIST, '_astro', file), 'utf8'), file).not.toMatch(
        /url\((['"]?)(https?:)?\/\//,
      );
    }
  });
});

describe('links', () => {
  it('resolves every internal link and asset to a built file', () => {
    const broken: string[] = [];
    for (const p of pages) {
      const refs = [...p.html.matchAll(/\s(?:href|src|action)="(\/[^"]*)"/g)].map((m) => m[1]!);
      for (const ref of refs) {
        if (ref.startsWith('//')) continue;
        if (!existsSync(fileFor(ref))) broken.push(`${p.url} → ${ref}`);
      }
    }
    expect(broken).toEqual([]);
  });

  it('points every same-page fragment link at an existing id', () => {
    const broken: string[] = [];
    for (const p of content) {
      const ids = new Set([...p.html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
      for (const [, id] of p.html.matchAll(/\shref="#([^"]+)"/g)) {
        if (!ids.has(id)) broken.push(`${p.url} → #${id}`);
      }
    }
    expect(broken).toEqual([]);
  });

  it('has no external links in the site chrome or content', () => {
    const external = pages.flatMap((p) =>
      [...p.html.matchAll(/\shref="(https?:\/\/[^"]+)"/g)]
        .map((m) => m[1]!)
        .filter((href) => !href.startsWith(origin))
        .map((href) => `${p.url} → ${href}`),
    );
    expect(external).toEqual([]);
  });
});

describe('contact form (Netlify Forms)', () => {
  const contactUrls = ['/en/contact/', '/es/contacto/', '/pt/contato/'];
  const thankYouUrls = ['/en/thank-you/', '/es/gracias/', '/pt/obrigado/'];

  it('is detectable by Netlify in every language and posts to the localized thank-you page', () => {
    contactUrls.forEach((url, i) => {
      const html = htmlOf(url);
      const forms = tags(html, 'form');
      expect(forms, url).toHaveLength(1);
      const form = forms[0]!;
      expect(attr(form, 'name'), url).toBe('contact');
      expect(attr(form, 'method')?.toUpperCase(), url).toBe('POST');
      expect(attr(form, 'data-netlify'), url).toBe('true');
      expect(attr(form, 'netlify-honeypot'), url).toBe('bot-field');
      expect(attr(form, 'action'), url).toBe(thankYouUrls[i]);
      expect(html, url).toMatch(/<input[^>]*name="form-name"[^>]*value="contact"/);
      expect(html, url).toMatch(/<input[^>]*name="bot-field"/);
    });
  });

  it('submits the same field names in every language, with native required validation', () => {
    const fieldsOf = (html: string) => {
      const form = html.slice(html.indexOf('<form'), html.indexOf('</form>'));
      return ['input', 'select', 'textarea'].flatMap((name) =>
        tags(form, name).map((t) => `${attr(t, 'name')}${/\srequired[\s>=]/.test(t) ? '*' : ''}`),
      );
    };
    const sets = contactUrls.map((url) => fieldsOf(htmlOf(url)).sort());
    expect(sets[1]).toEqual(sets[0]);
    expect(sets[2]).toEqual(sets[0]);
    for (const field of ['name*', 'company*', 'email*', 'service*', 'message*', 'consent*']) {
      expect(sets[0], field).toContain(field);
    }
  });
});

describe('sitemap and robots', () => {
  it('lists every indexable page exactly once, and nothing else', () => {
    const xml = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]!.replace(origin, ''));
    const indexable = content.filter((p) => !isNoindex(p)).map((p) => p.url);
    expect(locs.sort()).toEqual(indexable.sort());
  });

  it('points robots.txt to the sitemap', () => {
    expect(readFileSync(join(DIST, 'robots.txt'), 'utf8')).toContain(
      `Sitemap: ${origin}/sitemap.xml`,
    );
  });
});

describe('netlify.toml', () => {
  type Config = {
    build: { publish: string; command: string; environment: Record<string, string> };
    redirects: { from: string; to: string; status: number; force?: boolean }[];
    headers: { for: string; values: Record<string, string> }[];
  };
  const config = parse(readFileSync(join(ROOT, 'netlify.toml'), 'utf8')) as unknown as Config;

  it('publishes dist with the pinned Node version', () => {
    expect(config.build.publish).toBe('dist');
    expect(config.build.environment['NODE_VERSION']).toBe(
      readFileSync(join(ROOT, '.nvmrc'), 'utf8').trim(),
    );
  });

  it('sends the netlify.app address to the production domain first, in one hop', () => {
    expect(config.redirects[0]).toMatchObject({
      from: 'https://valorem-systems.netlify.app/*',
      to: 'https://www.valorem.systems/:splat',
      status: 301,
      force: true,
    });
  });

  it('redirects the root with a forced 301 and serves localized 404 pages', () => {
    const root = config.redirects.find((r) => r.from === '/');
    expect(root).toMatchObject({ to: '/en/', status: 301, force: true });
    for (const locale of ['en', 'es', 'pt']) {
      const rule = config.redirects.find((r) => r.from === `/${locale}/*`);
      expect(rule).toMatchObject({ to: `/${locale}/404/`, status: 404 });
      expect(rule?.force).toBeFalsy();
      expect(existsSync(fileFor(rule!.to)), rule!.to).toBe(true);
    }
  });

  it('sends a strict CSP and security headers on every path', () => {
    const all = config.headers.find((h) => h.for === '/*')!.values;
    const csp = all['Content-Security-Policy']!;
    expect(csp).not.toMatch(/unsafe-inline|unsafe-eval|\*/);
    for (const directive of [
      "default-src 'self'",
      "script-src 'self'",
      "style-src 'self'",
      "frame-ancestors 'none'",
      "form-action 'self'",
      "object-src 'none'",
      "base-uri 'self'",
    ]) {
      expect(csp).toContain(directive);
    }
    expect(all['X-Content-Type-Options']).toBe('nosniff');
    expect(all['Referrer-Policy']).toBe('strict-origin-when-cross-origin');
  });
});
