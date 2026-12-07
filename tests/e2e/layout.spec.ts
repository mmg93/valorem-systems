/**
 * Responsive layout: no page scrolls horizontally, and no text is pushed past the viewport,
 * at each of the ten reference widths. Intentional scroll regions (`.table-scroll`) are excluded.
 */
import { builtPages, expect, test } from './fixtures';

const WIDTHS = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920, 2560];

test.use({ contextOptions: { reducedMotion: 'reduce' } });

for (const width of WIDTHS) {
  test(`no horizontal overflow at ${width}px`, async ({ page }) => {
    test.setTimeout(120_000);
    await page.setViewportSize({ width, height: 900 });
    const failures: string[] = [];
    for (const url of builtPages()) {
      await page.goto(url);
      const result = await page.evaluate(() => {
        const vw = document.documentElement.clientWidth;
        const overflow = document.documentElement.scrollWidth - vw;
        const outside: string[] = [];
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        while (walker.nextNode() && outside.length < 3) {
          const node = walker.currentNode;
          const text = node.textContent?.trim();
          const parent = node.parentElement;
          if (!text || !parent || parent.closest('.table-scroll, .sr-only, [hidden]')) continue;
          const range = document.createRange();
          range.selectNodeContents(node);
          for (const rect of range.getClientRects()) {
            if (rect.width > 0 && (rect.right > vw + 1 || rect.left < -1)) {
              outside.push(text.slice(0, 40));
              break;
            }
          }
        }
        return { overflow, outside };
      });
      if (result.overflow > 0 || result.outside.length) {
        failures.push(`${url}: overflow ${result.overflow}px ${JSON.stringify(result.outside)}`);
      }
    }
    expect(failures).toEqual([]);
  });
}
