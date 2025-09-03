import type { User } from './models';
export const selectUserLabel = (u: User) => u.name ?? u.email;
