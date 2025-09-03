export function formatDateISO(d: Date | string | number) {
  const date = typeof d === 'string' || typeof d === 'number' ? new Date(d) : d;
  return date.toISOString();
}
