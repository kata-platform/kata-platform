// https://docs.expo.dev/guides/using-eslint/
// @ts-check
import { config } from '@kata/eslint-config/expo';
import tseslint from 'typescript-eslint';

export default tseslint.config(...config, {
  ignores: ['.expo/**', '.expo-shared/**', 'dist/**'],
});
