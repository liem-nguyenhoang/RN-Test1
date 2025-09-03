/**
 * Branded types for IDs to avoid mix-ups (e.g., UserId vs OrderId).
 */
export type Brand<K, T> = K & { __brand: T };

export type UserId = Brand<string, 'UserId'>;
export type Email = Brand<string, 'Email'>;
