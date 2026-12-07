/**
 * robots.txt. Production allows crawling and points to the sitemap. Netlify deploy
 * previews and branch deploys (CONTEXT ≠ production) disallow crawling so that preview
 * copies of the site are not indexed. Local builds (no CONTEXT) behave like production.
 */
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error('`site` must be set in astro.config.mjs to build robots.txt.');
  const context = process.env['CONTEXT'];
  const production = !context || context === 'production';
  const body = production
    ? `User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', site).href}\n`
    : 'User-agent: *\nDisallow: /\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
