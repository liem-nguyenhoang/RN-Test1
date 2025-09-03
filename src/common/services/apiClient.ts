import axios, { AxiosError, AxiosRequestConfig, AxiosResponse } from 'axios';
import { ENV } from '@/env';
import { authState, useAuthStore } from '@/common/stores/auth/auth.store';

type RefreshResponse = { accessToken: string; refreshToken?: string };

const api = axios.create({
  baseURL: ENV.API_BASE_URL,
  timeout: 15000,
});

api.interceptors.request.use((config: AxiosRequestConfig) => {
  const token = authState().accessToken;
  if (token) {
    // Never log tokens
    config.headers = { ...config.headers, Authorization: `Bearer ${token}` };
  }
  // Force HTTPS in production
  if (process.env.NODE_ENV === 'production' && config.baseURL?.startsWith('http://')) {
    throw new Error('Insecure HTTP is not allowed in production');
  }
  return config;
});

let isRefreshing = false;
let failedQueue: Array<{ resolve: (v?: unknown) => void; reject: (r?: any) => void; config: AxiosRequestConfig }> = [];

function processQueue(error: any, token: string | null = null) {
  failedQueue.forEach(p => {
    if (error) p.reject(error);
    else {
      if (token && p.config.headers) p.config.headers['Authorization'] = `Bearer ${token}`;
      p.resolve(api(p.config));
    }
  });
  failedQueue = [];
}

api.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as AxiosRequestConfig & { _retry?: boolean };
    if (!originalRequest || error.response?.status !== 401) return Promise.reject(error);

    if (originalRequest._retry) {
      authState().logout();
      return Promise.reject(error);
    }
    originalRequest._retry = true;

    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({ resolve, reject, config: originalRequest });
      });
    }

    try {
      isRefreshing = true;
      const { refreshToken } = authState();
      if (!refreshToken) {
        authState().logout();
        return Promise.reject(error);
      }
      const res = await axios.post<RefreshResponse>(`${ENV.API_BASE_URL}/auth/refresh`, { refreshToken });
      const newAccess = res.data.accessToken;
      const newRefresh = res.data.refreshToken ?? refreshToken;
      useAuthStore.getState().setTokens({ accessToken: newAccess, refreshToken: newRefresh });

      processQueue(null, newAccess);
      originalRequest.headers = { ...originalRequest.headers, Authorization: `Bearer ${newAccess}` };
      return api(originalRequest);
    } catch (refreshErr) {
      processQueue(refreshErr, null);
      authState().logout();
      return Promise.reject(refreshErr);
    } finally {
      isRefreshing = false;
    }
  }
);

export default api;
