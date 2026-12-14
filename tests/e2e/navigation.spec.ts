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
