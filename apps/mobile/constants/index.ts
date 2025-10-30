/**
 * Application constants
 *
 * Example usage:
 * ```typescript
 * import { COLORS } from '@/constants';
 * ```
 */

/**
 * Application color palette
 */
export const COLORS = {
  primary: '#007AFF',
  secondary: '#5856D6',
  success: '#34C759',
  warning: '#FF9500',
  error: '#FF3B30',
  background: '#FFFFFF',
  text: '#000000',
} as const;

/**
 * Application spacing scale
 */
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;
