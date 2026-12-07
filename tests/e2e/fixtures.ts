/**
 * Shared Playwright fixtures.
 *
 * `problems` serves every response with the production headers from netlify.toml (so the
 * Content-Security-Policy is enforced exactly as on Netlify) and collects console errors,
 * uncaught exceptions and CSP violations. `upgrade-insecure-requests` is removed because
 * the local preview server is plain HTTP; on Netlify (HTTPS) it has no effect on
 * same-origin resources.
 */
import { test as base } from '@playwright/test';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'smol-toml';

type NetlifyConfig = { headers: { for: string; values: Record<string, string> }[] };

const config = parse(readFileSync('netlify.toml', 'utf8')) as unknown as NetlifyConfig;
const productionHeaders = config.headers.find((h) => h.for === '/*')!.values;

export const testHeaders: Record<string, string> = {
  ...productionHeaders,
  'Content-Security-Policy': productionHeaders['Content-Security-Policy']!.replace(
    /;\s*upgrade-insecure-requests/,
    '',
  ),
};

/** Every built page (except the root meta-refresh), as URL paths. */
export function builtPages(): string[] {
  const walk = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) return walk(path);
      return entry.name.endsWith('.html') ? [path] : [];
    });
  return walk('dist')
    .map((file) => file.slice('dist'.length).replace(/index\.html$/, ''))
    .filter((url) => url !== '/')
    .sort();
}

export const test = base.extend<{ problems: string[] }>({
  problems: async ({ page }, use) => {
    const problems: string[] = [];
    await page.route('**/*', async (route) => {
      try {
        const response = await route.fetch();
        await route.fulfill({ response, headers: { ...response.headers(), ...testHeaders } });
      } catch (error) {
        // The page navigated away, or the test finished, while this request was in flight:
        // nobody needs the response any more. Any other failure is a real error.
        const abandoned = ['Fetch response has been disposed', 'Test ended'];
        if (abandoned.some((message) => String(error).includes(message))) return;
        throw error;
      }
    });
    await page.addInitScript(() => {
      document.addEventListener('securitypolicyviolation', (e) => {
        console.error(`CSP violation: ${e.violatedDirective} ${e.blockedURI}`);
      });
    });
    page.on('console', (msg) => {
      if (msg.type() === 'error') problems.push(`console: ${msg.text()}`);
    });
    page.on('pageerror', (error) => problems.push(`pageerror: ${error.message}`));
    await use(problems);
  },
});

export { expect } from '@playwright/test';
