import { readFileSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const sitemap = readFileSync(new URL('../dist/sitemap-0.xml', import.meta.url), 'utf8');
const paths = [
  ...[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]!).pathname),
  '/missing/',
  '/sr/missing/',
];

for (const path of paths) {
  test(`${path} is accessible in light and dark`, async ({ page }) => {
    for (const colorScheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme });
      await page.goto(path);
      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
        .analyze();
      expect(violations.map(({ id, nodes }) => [id, nodes.map((n) => n.html)])).toEqual([]);
    }
  });

  test(`${path} fits phone, tablet and desktop without errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (message) => {
      // The 404 pages answer with status 404, which the browser logs as an error.
      if (message.type() === 'error' && !message.text().includes('404')) {
        errors.push(message.text());
      }
    });
    for (const width of [320, 375, 768, 1024, 1440, 2560]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, `sideways scroll at ${width}px`).toBe(0);
    }
    expect(errors).toEqual([]);
  });
}

test('the phone menu works with the keyboard', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('/');
  const open = page.getByRole('button', { name: 'Menu' });
  const link = page.getByRole('link', { name: 'Experience', exact: true });
  await expect(link).toBeHidden();
  await open.focus();
  await page.keyboard.press('Enter');
  await expect(link).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(link).toBeHidden();
  await expect(open).toBeFocused();
  await open.click();
  const { violations } = await new AxeBuilder({ page }).include('#menu').analyze();
  expect(violations).toEqual([]);
  await link.click();
  await expect(page).toHaveURL('/experience/');
});

test('the skip link is the first stop and moves focus to the content', async ({ page }) => {
  await page.goto('/about/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
});

test('the language switch keeps the same page', async ({ page }) => {
  await page.goto('/projects/bedem/');
  await page.getByRole('link', { name: 'Srpski' }).filter({ visible: true }).click();
  await expect(page).toHaveURL('/sr/projects/bedem/');
  await page.getByRole('link', { name: 'English' }).filter({ visible: true }).click();
  await expect(page).toHaveURL('/projects/bedem/');
});

test('security headers, redirects and 404 pages come from the server', async ({ request }) => {
  const home = await request.get('/');
  const headers = home.headers();
  expect(headers['content-security-policy']).toContain("default-src 'none'");
  expect(headers['strict-transport-security']).toBe('max-age=31536000');
  expect(headers['x-content-type-options']).toBe('nosniff');
  expect(headers['x-frame-options']).toBe('DENY');
  expect(headers['x-robots-tag']).toBeUndefined();

  const stylesheet = (await home.text()).match(/href="(\/_astro\/[^"]+\.css)"/)![1]!;
  expect((await request.get(stylesheet)).headers()['cache-control']).toContain('immutable');

  const redirect = await request.get('/about', { maxRedirects: 0 });
  expect(redirect.status()).toBe(307);
  expect(redirect.headers()['location']).toBe('/about/');

  const missing = await request.get('/sr/missing/');
  expect(missing.status()).toBe(404);
  expect(await missing.text()).toContain('Stranica nije pronađena');

  for (const file of ['/robots.txt', '/llms.txt', '/llms-full.txt', '/sitemap-index.xml']) {
    expect((await request.get(file)).status(), file).toBe(200);
  }
});
