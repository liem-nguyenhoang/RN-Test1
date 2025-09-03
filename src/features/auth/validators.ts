export function validateEmail(email: string): string | null {
  if (!email) return 'Email is required';
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email) ? null : 'Email is invalid';
}
export function validatePassword(pass: string): string | null {
  if (!pass) return 'Password is required';
  if (pass.length < 6) return 'Password must be at least 6 characters';
  return null;
}
