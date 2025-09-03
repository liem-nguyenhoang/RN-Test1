import type { Profile } from './models';
export function mapApiToProfile(api: any): Profile {
  return { id: String(api.id), email: String(api.email), name: api.name ?? undefined };
}
