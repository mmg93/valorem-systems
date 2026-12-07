/**
 * Every built page, in both themes: loads under the production CSP without console errors,
 * and has no automatically detectable WCAG 2.2 A/AA violations (axe-core).
 * Automated checks find only part of all accessibility issues; manual review is still needed.
 */
import AxeBuilder from '@axe-core/playwright';
import { builtPages, expect, test } from './fixtures';

const WCAG = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

test.use({ contextOptions: { reducedMotion: 'reduce' } });

for (const theme of ['dark', 'light'] as const) {
  test.describe(`${theme} theme`, () => {
    for (const url of builtPages()) {
      test(url, async ({ page, problems }) => {
        if (theme === 'light') {
          await page.addInitScript(() => localStorage.setItem('vs-theme', 'light'));
        }
        const response = await page.goto(url);
        expect(response?.status()).toBe(200);
        await expect(page.locator('html')).toHaveAttribute('data-theme', theme);

        const results = await new AxeBuilder({ page }).withTags(WCAG).analyze();
        const violations = results.violations.map(
          (v) =>
            `${v.id} (${v.impact}): ${v.help} — ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`,
        );
        expect(violations).toEqual([]);
        expect(problems).toEqual([]);
      });
    }
  });
}
