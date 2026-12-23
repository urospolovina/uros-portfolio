import js from '@eslint/js';
import astro from 'eslint-plugin-astro';
import globals from 'globals';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig(
  { ignores: ['dist', '.astro', '.wrangler', 'playwright-report', 'test-results'] },
  js.configs.recommended,
  tseslint.configs.recommended,
  astro.configs['flat/recommended'],
  { languageOptions: { globals: { ...globals.node } } },
  { files: ['tests/**', 'scripts/**'], languageOptions: { globals: { ...globals.browser } } },
);
