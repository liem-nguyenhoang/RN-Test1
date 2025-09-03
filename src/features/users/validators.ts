export function validateUserName(name?: string): string | null {
  if (!name) return null; // optional
  if (name.length < 2) return 'Name too short';
  return null;
}
