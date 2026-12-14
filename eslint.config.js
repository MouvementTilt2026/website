import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import astro from 'eslint-plugin-astro';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import ts from 'typescript-eslint';

const layer = (name) => `**/${name}/**`;
const presentation = ['components', 'layouts', 'pages'].map(layer);

const boundary = (files, forbidden, message) => ({
  files,
  rules: {
    'no-restricted-imports': ['error', { patterns: [{ group: forbidden, message }] }],
  },
});

export default defineConfig(
  {
    ignores: [
      'dist/',
      '.astro/',
      'public/admin/sveltia-cms.js',
      'public/admin/chunks/',
      'playwright-report/',
      'test-results/',
    ],
  },
  js.configs.recommended,
  ...ts.configs.strict,
  ...astro.configs.recommended,
  ...astro.configs['jsx-a11y-strict'],
  {
    languageOptions: { globals: { ...globals.node, ...globals.browser } },
    rules: {
      '@typescript-eslint/no-non-null-assertion': 'off',
      complexity: ['error', 10],
      'max-depth': ['error', 3],
      'max-params': ['error', 4],
    },
  },
  {
    files: ['src/**'],
    rules: { 'max-lines': ['error', { max: 200, skipBlankLines: true }] },
  },
  { files: ['src/domain/**/*-catalog.ts'], rules: { 'max-lines': 'off' } },
  {
    files: ['**/*.tsx'],
    plugins: { 'react-hooks': reactHooks },
    rules: reactHooks.configs.flat.recommended.rules,
  },
  boundary(
    ['src/domain/**'],
    [layer('application'), layer('infrastructure'), ...presentation, 'astro', 'astro:*', 'node:*'],
    'The domain layer depends on nothing else.',
  ),
  boundary(
    ['src/application/**'],
    [layer('infrastructure'), ...presentation, 'astro', 'astro:*'],
    'The application layer only depends on the domain.',
  ),
  boundary(
    ['src/infrastructure/**'],
    presentation,
    'The infrastructure layer must not depend on the presentation.',
  ),
  boundary(
    ['src/components/**'],
    [layer('infrastructure'), layer('layouts'), layer('pages'), 'astro:content'],
    'Reusable components receive their data through props.',
  ),
  boundary(
    ['src/layouts/**', 'src/pages/**'],
    ['astro:content'],
    'Read content through src/infrastructure/content.',
  ),
);
