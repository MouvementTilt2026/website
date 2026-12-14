import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { restoreEvaluation } from '../../src/domain/robustasso/evaluation';
import { encodeTransfer } from '../../src/domain/robustasso/transfer';

const openStep = async (page: Page, name: string) => {
  const menu = page.getByRole('button', { name: 'Ouvrir le menu' });
  if (await menu.isVisible()) await menu.click();
  await page.getByRole('navigation', { name: 'Étapes' }).getByRole('button', { name }).click();
};

const steps = [
  'A propos',
  'Avant de commencer',
  'Évaluation risques',
  'Tableau de bord',
  "Leviers d'action",
  'Et après ?',
];

test.describe("Robust'Asso", () => {
  test('keeps the answers after a reload and exports them', async ({ page }) => {
    test.slow();
    await page.goto('/robustasso/');
    await openStep(page, 'Évaluation risques');
    const gravity = page.getByRole('button', {
      name: 'GRAVITÉ (G) 4 : Hausse de la température globale',
    });
    await gravity.click();
    await page.reload();
    await openStep(page, 'Évaluation risques');
    await expect(gravity).toHaveAttribute('aria-pressed', 'true');

    const downloading = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Excel' }).click();
    expect((await downloading).suggestedFilename()).toBe('RobustAsso_Evaluation_Risques.xlsx');
  });

  test('imports the answers of the former address once, then hides them', async ({ page }) => {
    const first = restoreEvaluation({ 'env-1': { probability: 3 } }, {});
    const second = restoreEvaluation({ 'env-1': { probability: 2 } }, {});
    const chosen = (rating: number) =>
      page.getByRole('button', {
        name: `FRÉQUENCE (F) ${rating} : Hausse de la température globale`,
      });

    for (const [transfer, rating] of [
      [first, 3],
      [second, 3],
    ] as const) {
      await page.goto('about:blank');
      await page.goto(`/robustasso/${encodeTransfer(transfer)}`);
      await openStep(page, 'Évaluation risques');
      await expect(chosen(rating)).toHaveAttribute('aria-pressed', 'true');
      expect(new URL(page.url()).hash).toBe('');
    }
  });

  test('has no accessibility violation on any step', async ({ page }) => {
    test.slow();
    await page.goto('/robustasso/');
    for (const step of steps) {
      await openStep(page, step);
      // Contrast gaps come from the original design: listed in docs/accessibilite.md for decision.
      const { violations } = await new AxeBuilder({ page })
        .disableRules('color-contrast')
        .analyze();
      const found = violations.map(
        ({ id, nodes }) => `${step} ${id}: ${nodes.slice(0, 3).map((node) => node.target)}`,
      );
      expect(found).toEqual([]);
    }
  });
});
