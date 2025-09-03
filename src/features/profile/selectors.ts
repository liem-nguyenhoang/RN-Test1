import type { Profile } from './models';
export const selectDisplayName = (p?: Profile | null) => p?.name ?? p?.email ?? 'User';
