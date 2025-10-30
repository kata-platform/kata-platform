import { z } from 'zod';

/**
 * Backend environment variables schema
 *
 * @example
 * ```typescript
 * import { backendEnv } from '@kata/env/backend';
 *
 * console.log(backendEnv.PORT); // 8080
 * console.log(backendEnv.NODE_ENV); // 'development'
 * ```
 */
const backendEnvSchema = z.object({
  /**
   * Server port number
   * @default 8080
   */
  PORT: z
    .string()
    .default('8080')
    .transform((val) => parseInt(val, 10))
    .pipe(z.number().min(1).max(65535)),

  /**
   * Node environment
   * @default 'development'
   */
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
});

/**
 * Validated backend environment variables
 */
export const backendEnv = backendEnvSchema.parse(process.env);

/**
 * Type of backend environment variables
 */
export type BackendEnv = z.infer<typeof backendEnvSchema>;
