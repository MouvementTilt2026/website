import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const onePagePerTemplate = [
  '/',
  '/nous-decouvrir',
  '/se-mettre-en-mouvement',
  '/accompagnement-tilt',
  '/les-membres',
  '/les-membres/fondation-groupe-edf',
  '/blog',
  '/blog/coalitions-philanthropiques',
  '/404',
  '/accessibilite',
  '/plan-du-site',
];

for (const url of onePagePerTemplate) {
  test(`${url} has no detectable WCAG 2.1 AA violation`, async ({ page }) => {
    await page.goto(url);
    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual(
      [],
    );
  });
}

test('skip link is the first focusable element', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Aller au contenu' })).toBeFocused();
});
