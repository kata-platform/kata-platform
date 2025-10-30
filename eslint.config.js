/**
 * Root ESLint configuration for the monorepo
 * Individual apps and packages have their own configurations
 */
export default [
  {
    ignores: [
      '**/node_modules/**',
      '**/dist/**',
      '**/build/**',
      '**/.turbo/**',
      '**/out/**',
      '**/.next/**',
      '**/coverage/**',
      '**/.expo/**',
      '**/android/**',
      '**/ios/**',
      'pnpm-lock.yaml',
    ],
  },
];
