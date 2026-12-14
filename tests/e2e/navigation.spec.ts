import { expect, test } from '@playwright/test';

test('the menu can be used with the keyboard', async ({ page, isMobile }) => {
  await page.goto('/');
  const toggle = isMobile
    ? page.getByRole('button', { name: 'Menu' })
    : page.getByRole('button', { name: 'Monde associatif' });
  await toggle.focus();
  await page.keyboard.press('Enter');

  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('link', { name: 'Les Tilters' })).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
});

test('a submenu opened by the mouse closes with Escape', async ({ page, isMobile }) => {
  test.skip(isMobile, 'No hover on touch screens');
  await page.goto('/');
  const link = page.getByRole('link', { name: 'Les Tilters' });
  await page.getByRole('button', { name: 'Monde associatif' }).hover();
  await expect(link).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(link).toBeHidden();
});

test('no page overflows a 320 pixel wide screen', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  for (const path of ['/blog/tour-de-france-des-associations-a-visee-regenerative', '/atlas/']) {
    await page.goto(path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  }
});
