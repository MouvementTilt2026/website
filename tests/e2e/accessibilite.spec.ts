import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

// Ajouter ici une page par gabarit (pas chaque article ni chaque membre).
const gabarits = ['/', '/404'];

for (const url of gabarits) {
  test(`${url} : aucune violation WCAG 2.1 AA détectable`, async ({ page }) => {
    await page.goto(url);
    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual(
      [],
    );
  });
}

test('le lien d’évitement mène au contenu', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Aller au contenu' })).toBeFocused();
});
