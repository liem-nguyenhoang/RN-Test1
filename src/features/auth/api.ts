import api from '@/common/services/apiClient';

export type LoginPayload = { email: string; password: string };
export type LoginResponse = {
  accessToken: string;
  refreshToken: string;
  user: { id: string; email: string; name?: string };
};

export async function login(payload: LoginPayload): Promise<LoginResponse> {
  const { data } = await api.post<LoginResponse>('/auth/login', payload);
  return data;
}
