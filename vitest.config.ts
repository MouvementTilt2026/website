import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    reporters: 'dot',
    projects: [
      { test: { name: 'unit', include: ['tests/unit/**/*.test.ts'] } },
      // Lit dist/ : lancer « npm run build » avant.
      { test: { name: 'integration', include: ['tests/integration/**/*.test.ts'] } },
    ],
  },
});
