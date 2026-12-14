import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    reporters: 'dot',
    projects: [
      { test: { name: 'unit', include: ['tests/unit/**/*.test.ts'] } },
      // Reads dist/: run the build first.
      { test: { name: 'integration', include: ['tests/integration/**/*.test.ts'] } },
    ],
  },
});
