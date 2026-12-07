/**
 * Generates the static brand assets in public/ from the logo geometry and the dictionaries:
 *
 *   public/favicon.svg, public/favicon.ico (16/32/48), public/apple-touch-icon.png (180)
 *   public/brand/valorem-systems-mark.svg           (for light backgrounds)
 *   public/brand/valorem-systems-mark-reversed.svg  (for dark backgrounds)
 *   public/brand/valorem-systems-mark-512.png       (Organization logo in JSON-LD)
 *   public/og/og-{en,es,pt}.png                      (1200×630 social preview images)
 *
 * Run after changing the mark, the palette or the hero slogan:
 *   npm run assets:brand
 * Outputs are committed, so production builds do not need a browser.
 * Requires Node ≥ 22.18 (TypeScript type stripping) and the project's Playwright.
 *
 * The mark is preliminary and pending owner approval (see docs/DESIGN-SYSTEM.md).
 */
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from '@playwright/test';
import { LOGO_ARM, LOGO_SEGMENTS, LOGO_VIEWBOX } from '../src/components/ui/logo-geometry.ts';
import en from '../src/i18n/dictionaries/en.ts';
import es from '../src/i18n/dictionaries/es.ts';
import pt from '../src/i18n/dictionaries/pt.ts';

const root = fileURLToPath(new URL('..', import.meta.url));
const pub = (...parts) => join(root, 'public', ...parts);

/** Brand colors (dark identity), mirrored from src/styles/global.css. */
const C = {
  midnight: '#080b12',
  bg: '#0b1220',
  text: '#f8fafc',
  muted: '#94a3b8',
  signalText: '#7fa0f2',
  signalTextLight: '#2348c4',
  signal: '#2d5bd9',
  clarity: '#67c7d8',
  complexity: '#6b7a92',
};

/** The mark as SVG shapes. Presentation attributes only (no <style>), so CSP is irrelevant. */
const markShapes = (segment, arm) =>
  [
    ...LOGO_SEGMENTS.map((p) => `<polygon fill="${segment}" points="${p}"/>`),
    `<polygon fill="${arm}" points="${LOGO_ARM}"/>`,
  ].join('');

const markSvg = (segment, arm) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${LOGO_VIEWBOX}">${markShapes(segment, arm)}</svg>\n`;

/** Rounded dark tile with the reversed mark: favicon and app icons. */
const tileSvg = ({ rounded }) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">` +
  `<rect width="40" height="40" rx="${rounded ? 9 : 0}" fill="${C.bg}"/>` +
  `<g transform="translate(5 5) scale(0.75)">${markShapes(C.signalText, C.text)}</g>` +
  `</svg>\n`;

/** Builds an ICO file from PNG images (PNG-compressed entries, supported since Windows Vista). */
function ico(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // image type: 1 = icon
  header.writeUInt16LE(images.length, 4);
  const directory = Buffer.alloc(16 * images.length);
  let offset = header.length + directory.length;
  images.forEach(({ size, png }, i) => {
    const o = i * 16;
    const dimension = size >= 256 ? 0 : size; // one byte: 0 stands for 256
    directory.writeUInt8(dimension, o); // width
    directory.writeUInt8(dimension, o + 1); // height
    directory.writeUInt16LE(1, o + 4); // color planes
    directory.writeUInt16LE(32, o + 6); // bits per pixel
    directory.writeUInt32LE(png.length, o + 8);
    directory.writeUInt32LE(offset, o + 12);
    offset += png.length;
  });
  return Buffer.concat([header, directory, ...images.map((img) => img.png)]);
}

/** Deterministic pseudo-random numbers, so regenerated images are identical. */
function mulberry32(seed) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** The brand's "complexity → clarity" motif: scattered points resolving into one line and node. */
function resolutionMotif() {
  const rand = mulberry32(20261206);
  const y0 = 548;
  const parts = [];
  const scatter = Array.from({ length: 34 }, () => [72 + rand() * 250, 486 + rand() * 124]);
  for (let i = 0; i < 7; i++) {
    const [ax, ay] = scatter[Math.floor(rand() * scatter.length)];
    const [bx, by] = scatter[Math.floor(rand() * scatter.length)];
    const cx = 72 + rand() * 260;
    const cy = 480 + rand() * 140;
    parts.push(
      `<path d="M${ax.toFixed(1)} ${ay.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}" fill="none" stroke="${C.complexity}" stroke-opacity="0.45" stroke-width="1"/>`,
    );
  }
  for (const [x, y] of scatter) {
    parts.push(
      `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(1.6 + rand() * 1.8).toFixed(1)}" fill="${C.complexity}"/>`,
    );
  }
  // Three lanes converge into the single line.
  for (const [ly, op] of [
    [508, 0.55],
    [588, 0.55],
  ]) {
    parts.push(
      `<path d="M300 ${ly} C420 ${ly}, 460 ${y0}, 560 ${y0}" fill="none" stroke="${C.signalText}" stroke-opacity="${op}" stroke-width="1.5"/>`,
    );
  }
  parts.push(
    `<path d="M300 ${y0} L1080 ${y0}" fill="none" stroke="url(#line)" stroke-width="2.5" stroke-linecap="round"/>`,
    `<circle cx="1104" cy="${y0}" r="30" fill="${C.clarity}" fill-opacity="0.12"/>`,
    `<circle cx="1104" cy="${y0}" r="16" fill="none" stroke="${C.clarity}" stroke-opacity="0.6" stroke-width="1.5"/>`,
    `<circle cx="1104" cy="${y0}" r="7" fill="${C.clarity}"/>`,
  );
  return (
    `<svg class="motif" viewBox="0 0 1200 630" width="1200" height="630" aria-hidden="true">` +
    `<defs><linearGradient id="line" x1="300" x2="1080" y1="0" y2="0" gradientUnits="userSpaceOnUse">` +
    `<stop offset="0" stop-color="${C.signal}"/><stop offset="1" stop-color="${C.clarity}"/></linearGradient></defs>` +
    parts.join('') +
    `</svg>`
  );
}

const escapeHtml = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function ogHtml(dictionary, fontUrl) {
  const hero = dictionary.home.hero;
  return `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: 'Archivo'; src: url('${fontUrl}') format('woff2'); font-weight: 100 900; font-stretch: 62% 125%; }
html, body { margin: 0; width: 1200px; height: 630px; background: ${C.bg}; }
body { position: relative; overflow: hidden; font-family: 'Archivo', sans-serif; color: ${C.text}; }
.guides { position: absolute; inset: 0 72px; display: grid; grid-template-columns: repeat(12, 1fr); column-gap: 24px; }
.guides span { border-inline: 1px solid rgb(148 163 184 / 0.05); }
.brand { position: absolute; left: 72px; top: 60px; display: flex; align-items: center; gap: 16px; }
.brand svg { width: 48px; height: 48px; }
.word { font-size: 21px; font-weight: 620; font-stretch: 125%; letter-spacing: 0.1em; text-transform: uppercase; }
.copy { position: absolute; left: 72px; right: 72px; top: 170px; }
.eyebrow { margin: 0 0 24px; font-size: 19px; font-weight: 600; font-stretch: 112%; letter-spacing: 0.14em; text-transform: uppercase; color: ${C.signalText}; }
h1 { margin: 0; font-size: 80px; line-height: 1.02; font-weight: 560; font-stretch: 118%; letter-spacing: -0.028em; white-space: nowrap; }
h1 span { display: block; }
.motif { position: absolute; inset: 0; }
</style></head><body>
<div class="guides">${'<span></span>'.repeat(12)}</div>
${resolutionMotif()}
<div class="brand"><svg viewBox="${LOGO_VIEWBOX}">${markShapes(C.signalText, C.text)}</svg><span class="word">Valorem Systems</span></div>
<div class="copy"><p class="eyebrow">${escapeHtml(hero.eyebrow)}</p>
<h1><span>${escapeHtml(hero.titleLine1)}</span><span>${escapeHtml(hero.titleLine2)}</span></h1></div>
</body></html>`;
}

async function main() {
  await mkdir(pub('brand'), { recursive: true });
  await mkdir(pub('og'), { recursive: true });

  await writeFile(pub('favicon.svg'), tileSvg({ rounded: true }));
  await writeFile(pub('brand', 'valorem-systems-mark.svg'), markSvg(C.signalTextLight, C.bg));
  await writeFile(pub('brand', 'valorem-systems-mark-reversed.svg'), markSvg(C.signalText, C.text));

  const work = await mkdtemp(join(tmpdir(), 'vs-brand-'));
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ deviceScaleFactor: 1 });

    /** Renders standalone SVG markup to a PNG of the given size. */
    const renderSvg = async (svg, size, transparent) => {
      await page.setViewportSize({ width: size, height: size });
      await page.setContent(
        `<html><body style="margin:0;background:transparent">${svg.replace('<svg ', `<svg width="${size}" height="${size}" `)}</body></html>`,
      );
      return page.screenshot({ omitBackground: transparent });
    };

    const icoImages = [];
    for (const size of [16, 32, 48]) {
      icoImages.push({ size, png: await renderSvg(tileSvg({ rounded: true }), size, true) });
    }
    await writeFile(pub('favicon.ico'), ico(icoImages));
    // iOS applies its own rounded mask: use a full-bleed, opaque tile.
    await writeFile(
      pub('apple-touch-icon.png'),
      await renderSvg(tileSvg({ rounded: false }), 180, false),
    );
    await writeFile(
      pub('brand', 'valorem-systems-mark-512.png'),
      await renderSvg(markSvg(C.signalTextLight, C.bg), 512, true),
    );

    const fontUrl = pathToFileURL(
      join(root, 'node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2'),
    ).href;
    await page.setViewportSize({ width: 1200, height: 630 });
    for (const [locale, dictionary] of Object.entries({ en, es, pt })) {
      const file = join(work, `og-${locale}.html`);
      await writeFile(file, ogHtml(dictionary, fontUrl));
      await page.goto(pathToFileURL(file).href);
      await page.evaluate(() => document.fonts.ready);
      // Largest headline size (80px → 56px) whose longest line fits the text column.
      const size = await page.evaluate(() => {
        const copy = document.querySelector('.copy');
        const h1 = copy.querySelector('h1');
        for (let px = 80; px >= 56; px -= 2) {
          h1.style.fontSize = `${px}px`;
          if (copy.scrollWidth <= copy.clientWidth) return px;
        }
        return 0;
      });
      if (!size) throw new Error(`OG headline for "${locale}" does not fit at 56px.`);
      console.log(`og-${locale}.png: headline ${size}px`);
      await page.screenshot({ path: pub('og', `og-${locale}.png`) });
    }
  } finally {
    await browser.close();
    await rm(work, { recursive: true, force: true });
  }
  console.log('Brand assets written to public/.');
}

await main();
