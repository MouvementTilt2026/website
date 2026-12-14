import { readFile } from 'node:fs/promises';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const views = ['associations', 'pratiques', 'ressources', 'demarche', 'asso/halage'];

test.describe('atlas', () => {
  test('filters and searches the associations, then resets', async ({ page }) => {
    await page.goto('/atlas/');
    const count = page.locator('[data-view="associations"] [data-count]');
    await page.getByRole('searchbox', { name: /Rechercher une association/ }).fill('beauvois');
    await expect(count).toHaveText('1 / 17 associations');
    await page.getByRole('button', { name: 'Réinitialiser' }).click();
    await page.locator('[data-filter="sector"] summary').click();
    await page.getByRole('checkbox', { name: 'Santé' }).check();
    await expect(count).toHaveText('1 / 17 associations');
    await expect(page.locator('[data-marker="halage"]')).toHaveAttribute('aria-disabled', 'true');
  });

  test('opens a sheet with the keyboard and closes it with Escape', async ({ page }) => {
    await page.goto('/atlas/');
    await page.locator('[data-marker="halage"]').focus();
    await page.keyboard.press('Enter');
    const sheet = page.getByRole('dialog', { name: 'Halage' });
    await expect(sheet).toBeVisible();
    await expect(page).toHaveURL(/#\/asso\/halage$/);
    await page.keyboard.press('Escape');
    await expect(sheet).toBeHidden();
    await expect(page).toHaveURL(/#\/associations$/);
  });

  test('follows a direct link and the browser history', async ({ page }) => {
    await page.goto('/atlas/#/asso/le-jardin');
    await expect(page.getByRole('dialog', { name: 'Le Jardin' })).toBeVisible();
    await page.getByRole('button', { name: 'Fermer' }).click();
    await page.getByRole('link', { name: 'Télécharger nos ressources' }).click();
    await expect(page.getByRole('heading', { name: 'Ressources' })).toBeVisible();
    await page.goBack();
    await expect(page.getByRole('list').first()).toBeVisible();
  });

  test('downloads every practice as a CSV file', async ({ page }) => {
    await page.goto('/atlas/#/pratiques');
    const downloading = page.waitForEvent('download');
    await page.getByRole('link', { name: 'Télécharger toutes les pratiques (CSV)' }).click();
    const download = await downloading;
    expect(download.suggestedFilename()).toBe('Pratiques-Tilt.csv');
    const csv = await readFile(await download.path(), 'utf8');
    expect(csv.split('\r\n')).toHaveLength(55);
  });

  test('opens the sheet on the chosen practice', async ({ page }) => {
    await page.goto('/atlas/#/pratiques');
    await page.getByRole('link', { name: 'Partager la gouvernance' }).click();
    const sheet = page.getByRole('dialog', { name: 'Le Jardin' });
    await expect(sheet.locator('[data-highlighted]')).toContainText('Partager la gouvernance');
  });

  for (const theme of ['dark', 'light']) {
    for (const view of views) {
      test(`${view} has no accessibility violation in ${theme} theme`, async ({ page }) => {
        test.slow();
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await page.goto(`/atlas/#/${view}`);
        if (theme === 'light') {
          await page.locator('body').evaluate((body) => (body.dataset['theme'] = 'light'));
          await page.waitForTimeout(400);
        }
        // Contrast gaps come from the original design: listed in docs/accessibilite.md for decision.
        const results = await new AxeBuilder({ page }).disableRules('color-contrast').analyze();
        const violations = results.violations.map(({ id, nodes }) => ({
          id,
          targets: nodes.slice(0, 4).map((node) => `${node.target} ${node.failureSummary}`),
        }));
        expect(violations).toEqual([]);
      });
    }
  }
});
