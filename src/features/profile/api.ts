import api from '@/common/services/apiClient';
import type { User } from '@/common/stores/auth/auth.store';

export async function getMe(): Promise<User> {
  const { data } = await api.get<User>('/me');
  return data;
}

export async function updateMe(payload: Partial<User>): Promise<User> {
  const { data } = await api.patch<User>('/me', payload);
  return data;
}
