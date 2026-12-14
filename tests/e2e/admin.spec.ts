import { expect, test } from '@playwright/test';

const states = [
  { name: 'en cours', status: 'in_progress', conclusion: null, text: 'Mise en ligne en cours' },
  { name: 'en ligne', status: 'completed', conclusion: 'success', text: '✔ En ligne depuis' },
  { name: 'en échec', status: 'completed', conclusion: 'failure', text: 'a échoué' },
];

for (const { name, status, conclusion, text } of states) {
  test(`l’administration annonce une mise en ligne ${name}`, async ({ page }) => {
    await page.route(/api\.github\.com/, (route) =>
      route.fulfill({
        json: {
          workflow_runs: [
            { head_sha: 'local', status, conclusion, html_url: 'https://github.com/run' },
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
