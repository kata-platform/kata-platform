import { z } from 'zod';

/**
 * Mobile (Expo) environment variables schema
 *
 * @example
 * ```typescript
 * import { mobileEnv } from '@kata/env/mobile';
 *
 * console.log(mobileEnv.EXPO_PUBLIC_TRPC_URL); // 'http://localhost:8080/trpc'
 * ```
 */
const mobileEnvSchema = z.object({
  /**
   * tRPC backend URL
   * Must be a valid HTTP/HTTPS URL
   */
  EXPO_PUBLIC_TRPC_URL: z.string().url({
    message: 'EXPO_PUBLIC_TRPC_URL must be a valid URL',
  }),
});

/**
 * Validated mobile environment variables
 */
export const mobileEnv = mobileEnvSchema.parse(process.env);

/**
 * Type of mobile environment variables
 */
export type MobileEnv = z.infer<typeof mobileEnvSchema>;
