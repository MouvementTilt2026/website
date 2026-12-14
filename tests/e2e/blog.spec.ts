import { expect, test } from '@playwright/test';

test('a tag filters the articles and is kept in the address', async ({ page }) => {
  await page.goto('/blog');
  const articles = page.locator('[data-post]:visible');
  const total = await articles.count();

  await page.getByRole('link', { name: 'Témoignages' }).press('Enter');

  await expect(page).toHaveURL(/tag=temoignages/);
  await expect(articles).not.toHaveCount(total);
  await expect(articles.first()).toBeVisible();
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('every article stays reachable', async ({ page }) => {
    await page.goto('/blog');
    const links = page.locator('[data-post] a');

    await expect(links).not.toHaveCount(0);
    await expect(links.last()).toBeVisible();
  });
});
