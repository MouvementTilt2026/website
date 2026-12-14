import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

it('docker compose Playwright image matches the installed version', () => {
  const compose = readFileSync('docker-compose.yml', 'utf8');
  const { version } = JSON.parse(
    readFileSync('node_modules/@playwright/test/package.json', 'utf8'),
  );
  expect(compose).toContain(`playwright:v${version}-`);
});
