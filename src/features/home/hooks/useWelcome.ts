import { useMemo } from 'react';
import { APP } from '@/common/constants/app';

export function useWelcome() {
  const message = useMemo(() => `Welcome to ${APP.name}`, []);
  return { message };
}
