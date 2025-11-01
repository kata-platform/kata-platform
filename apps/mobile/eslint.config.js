// https://docs.expo.dev/guides/using-eslint/
// @ts-check

import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { config } from '@kata/eslint-config/expo';
import tseslint from 'typescript-eslint';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default tseslint.config(
  ...config,
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: __dirname,
      },
    },
  },
  {
    ignores: ['.expo/**', '.expo-shared/**', 'dist/**'],
  },
);
