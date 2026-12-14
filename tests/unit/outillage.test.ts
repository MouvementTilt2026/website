import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

// Dependabot met à jour package.json mais pas l'image de docker-compose.yml.
it('l’image Docker Playwright a la même version que la librairie', () => {
  const compose = readFileSync('docker-compose.yml', 'utf8');
  const { version } = JSON.parse(
    readFileSync('node_modules/@playwright/test/package.json', 'utf8'),
  );
  expect(compose).toContain(`playwright:v${version}-`);
});
