import { expect, test } from '@playwright/test';

const states = [
  { name: 'en cours', status: 'in_progress', conclusion: null, text: 'Mise en ligne en cours' },
  { name: 'en ligne', status: 'completed', conclusion: 'success', text: '✔ En ligne depuis' },
  { name: 'en échec', status: 'completed', conclusion: 'failure', text: 'a échoué' },
];

for (const { name, status, conclusion, text } of states) {
  test(`l’administration annonce une mise en ligne ${name}`, async ({ page, request }) => {
    const { commit } = await (await request.get('version.json')).json();
    await page.route(/api\.github\.com/, (route) =>
      route.fulfill({
        json: {
          workflow_runs: [
            { head_sha: commit, status, conclusion, html_url: 'https://github.com/run' },
          ],
        },
      }),
    );
    await page.goto('admin/index.html');

    await expect(page.getByRole('status').filter({ hasText: text })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Voir le détail' })).toBeVisible({
      visible: conclusion === 'failure',
    });
  });
}

test('l’administration porte les couleurs de Tilt', async ({ page }) => {
  await page.goto('admin/index.html');

  await expect(page.getByRole('heading', { name: 'Administration Tilt' })).toBeVisible();
  await expect(page.locator('link[rel="stylesheet"][href="theme.css"]')).toBeAttached();
  await expect(page.getByRole('button', { name: /GitHub/ })).toHaveCSS(
    'color',
    'rgb(252, 255, 236)',
  );
});
