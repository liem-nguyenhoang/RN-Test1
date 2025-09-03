function maskToken(value?: string | null) {
  if (!value) return '';
  return value.slice(0, 4) + '...' + value.slice(-2);
}

export const logger = {
  info: (...args: any[]) => console.log('[INFO]', ...args),
  warn: (...args: any[]) => console.warn('[WARN]', ...args),
  error: (...args: any[]) => console.error('[ERROR]', ...args),
  token: (label: string, token?: string | null) => console.log(`[TOKEN] ${label}:`, maskToken(token)),
};
