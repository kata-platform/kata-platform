/**
 * Utility functions
 *
 * Example usage:
 * ```typescript
 * import { formatDate } from '@/utils';
 * ```
 */

/**
 * Format a date to ISO string
 */
export function formatDate(date: Date): string {
  return date.toISOString();
}

/**
 * Sleep for a given number of milliseconds
 */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
