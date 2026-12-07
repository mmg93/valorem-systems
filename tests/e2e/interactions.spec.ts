/**
 * Behavior tests: security headers, theme, language switching, navigation, the contact
 * form (validation, success, network failure), reduced motion and the no-JavaScript baseline.
 */
import type { Page } from '@playwright/test';
import { expect, test } from './fixtures';

/** Flags the tests set on `window` inside the page. */
type TestWindow = Window & { __injected?: boolean; __themeAtBody?: string | undefined };

test.describe('security', () => {
  test('serves the production CSP and blocks injected inline scripts', async ({
    page,
    problems,
  }) => {
    const response = await page.goto('/en/');
    expect(response?.headers()['content-security-policy']).toContain("script-src 'self'");
    const executed = await page.evaluate(() => {
      const script = document.createElement('script');
      script.textContent = 'window.__injected = true';
      document.head.append(script);
      return (window as TestWindow).__injected === true;
    });
    expect(executed).toBe(false);
    // Violation reports arrive asynchronously.
    await expect.poll(() => problems.some((p) => p.includes('CSP violation'))).toBe(true);
  });
});

test.describe('theme', () => {
  test('toggles, persists and is applied before the body is parsed', async ({ page, problems }) => {
    await page.goto('/en/');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await page.getByRole('button', { name: 'Switch to light theme' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    expect(await page.evaluate(() => localStorage.getItem('vs-theme'))).toBe('light');

    // Record the theme at the moment <body> first exists: proves there is no dark→light flash.
    await page.addInitScript(() => {
      new MutationObserver((_, observer) => {
        if (document.body) {
          (window as TestWindow).__themeAtBody = document.documentElement.dataset['theme'];
          observer.disconnect();
        }
      }).observe(document, { childList: true, subtree: true }); // <html> does not exist yet
    });
    await page.reload();
    expect(await page.evaluate(() => (window as TestWindow).__themeAtBody)).toBe('light');
    await expect(page.getByRole('button', { name: 'Switch to dark theme' })).toBeVisible();
    expect(problems).toEqual([]);
  });
});

test.describe('language selector', () => {
  test('goes to the equivalent page in the chosen language', async ({ page, problems }) => {
    await page.goto('/en/services/custom-software/');
    const nav = page.getByRole('navigation', { name: 'Language' });
    await expect(nav.getByRole('link', { name: 'English' })).toHaveAttribute(
      'aria-current',
      'true',
    );
    await nav.getByRole('link', { name: 'Español' }).click();
    await expect(page).toHaveURL('/es/servicios/software-a-medida/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    await page
      .getByRole('navigation', { name: 'Idioma' })
      .getByRole('link', { name: 'Português' })
      .click();
    await expect(page).toHaveURL('/pt/servicos/software-customizado/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
    expect(problems).toEqual([]);
  });

  test('links articles to their translations', async ({ page }) => {
    await page.goto('/en/insights/custom-software-vs-off-the-shelf/');
    await page
      .getByRole('navigation', { name: 'Language' })
      .getByRole('link', { name: 'Português' })
      .click();
    await expect(page).toHaveURL('/pt/artigos/software-customizado-ou-solucoes-prontas/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Software customizado');
  });
});

test.describe('navigation', () => {
  test('mobile menu opens and closes with the keyboard and restores focus', async ({
    page,
    problems,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/en/');
    const toggle = page.getByRole('button', { name: 'Open menu' });
    await toggle.focus();
    await page.keyboard.press('Enter');
    const closeToggle = page.getByRole('button', { name: 'Close menu' });
    await expect(closeToggle).toHaveAttribute('aria-expanded', 'true');
    const mobileNav = page.locator('#mobile-nav');
    await expect(mobileNav).toBeVisible();
    await expect(mobileNav.getByRole('link', { name: 'Home' })).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(mobileNav).toBeHidden();
    await expect(page.getByRole('button', { name: 'Open menu' })).toBeFocused();
    expect(problems).toEqual([]);
  });

  test('services mega menu opens from its button and closes with Escape', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/en/');
    const toggle = page.getByRole('button', { name: 'Show services' });
    await toggle.focus();
    await page.keyboard.press('Enter');
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    const panel = page.locator('#mega-services');
    await expect(panel.getByRole('link', { name: 'Custom Software Development' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(panel).toBeHidden();
    await expect(toggle).toBeFocused();
  });

  test('skip link moves focus to the main content', async ({ page }) => {
    await page.goto('/en/about/');
    await page.keyboard.press('Tab');
    const skip = page.getByRole('link', { name: 'Skip to content' });
    await expect(skip).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('main#main')).toBeFocused();
  });
});

test.describe('contact form', () => {
  const DESCRIPTION = 'We need to map our approval process before choosing any software for it.';

  const fillValid = async (page: Page) => {
    await page.getByLabel('Full name').fill('Test Person');
    await page.getByLabel('Company').fill('Example Company');
    await page.getByLabel('Business email').fill('person@example.com');
    await page.getByLabel('Service of interest').selectOption('consulting');
    await page.getByLabel('Project description').fill(DESCRIPTION);
    await page.getByRole('checkbox').check();
  };

  test('lists every error in a focused summary and marks the fields', async ({
    page,
    problems,
  }) => {
    await page.goto('/en/contact/');
    await page.getByRole('button', { name: 'Send message' }).click();
    const summary = page.locator('#form-summary');
    await expect(summary).toBeVisible();
    await expect(summary).toBeFocused();
    await expect(summary.getByRole('listitem')).toHaveCount(6);
    for (const label of ['Full name', 'Company', 'Business email', 'Project description']) {
      await expect(page.getByLabel(label)).toHaveAttribute('aria-invalid', 'true');
    }
    await expect(page.getByRole('checkbox')).toHaveAttribute('aria-invalid', 'true');

    await page.getByLabel('Business email').fill('not-an-email');
    await page.getByLabel('Business email').blur();
    await expect(page.locator('#cf-email-error')).toHaveText(
      'Enter an email address in the format name@company.com.',
    );
    // A summary link moves focus to its field.
    await summary.getByRole('link', { name: /^Company/ }).click();
    await expect(page.getByLabel('Company')).toBeFocused();
    expect(problems).toEqual([]);
  });

  test('shows localized messages', async ({ page }) => {
    await page.goto('/pt/contato/');
    await page.getByRole('button', { name: 'Enviar mensagem' }).click();
    await expect(page.locator('#form-summary')).toContainText('Corrija os campos destacados.');
    await expect(page.locator('#cf-name-error')).toHaveText('Este campo é obrigatório.');
  });

  test('posts URL-encoded data to Netlify and opens the thank-you page', async ({
    page,
    problems,
  }) => {
    let body = '';
    let contentType = '';
    await page.route('**/en/thank-you/', async (route) => {
      if (route.request().method() === 'POST') {
        body = route.request().postData() ?? '';
        contentType = route.request().headers()['content-type'] ?? '';
        await route.fulfill({ status: 200, body: 'ok' });
      } else {
        await route.fallback();
      }
    });
    await page.goto('/en/contact/');
    await fillValid(page);
    await page.getByRole('button', { name: 'Send message' }).click();
    await expect(page).toHaveURL('/en/thank-you/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Message sent.');

    expect(contentType).toBe('application/x-www-form-urlencoded');
    const data = new URLSearchParams(body);
    expect(data.get('form-name')).toBe('contact');
    expect(data.get('bot-field')).toBe('');
    expect(data.get('language')).toBe('en');
    expect(data.get('email')).toBe('person@example.com');
    expect(data.get('service')).toBe('consulting');
    expect(data.get('consent')).toBe('yes');
    expect(problems).toEqual([]);
  });

  test('keeps the text and reports a network failure', async ({ page }) => {
    await page.route('**/en/thank-you/', (route) =>
      route.request().method() === 'POST' ? route.abort('failed') : route.fallback(),
    );
    await page.goto('/en/contact/');
    await fillValid(page);
    const submit = page.getByRole('button', { name: 'Send message' });
    await submit.click();
    await expect(page.locator('#form-status')).toHaveText(
      'Your message could not be sent. Check your connection and try again; your text is still in the form.',
    );
    await expect(page).toHaveURL('/en/contact/');
    await expect(submit).toHaveAttribute('aria-disabled', 'false');
    await expect(page.getByLabel('Project description')).toHaveValue(DESCRIPTION);
  });
});

test.describe('motion', () => {
  test('reduced motion: no animations run and the diagram is fully drawn', async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto('/en/');
    const figure = page.locator('[data-resolution]');
    await expect(figure).toHaveClass(/is-ready/);
    await expect(figure).not.toHaveClass(/is-pending/);
    expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
    await context.close();
  });

  test('with motion allowed, the diagram plays once when it is visible', async ({ page }) => {
    await page.goto('/en/');
    const figure = page.locator('[data-resolution]');
    await figure.scrollIntoViewIfNeeded();
    await expect(figure).not.toHaveClass(/is-pending/);
    expect(await page.evaluate(() => document.getAnimations().length)).toBeGreaterThan(0);
  });
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('content, navigation and the form remain usable', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/en/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Business First.');
    // The menu button needs JavaScript; the full navigation is rendered as a list instead.
    await expect(page.locator('.menu-toggle')).toBeHidden();
    await expect(page.locator('#mobile-nav').getByRole('link', { name: 'Contact' })).toBeVisible();

    await page.goto('/en/contact/');
    const form = page.locator('form[name="contact"]');
    await expect(form).not.toHaveAttribute('novalidate');
    await expect(form).toHaveAttribute('action', '/en/thank-you/');
    await expect(page.getByLabel('Full name')).toHaveAttribute('required', '');
  });
});
