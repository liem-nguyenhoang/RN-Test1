import type { AxiosRequestConfig } from 'axios';
import api from './apiClient';

export async function request<T = any>(config: AxiosRequestConfig, signal?: AbortSignal): Promise<T> {
  const finalConfig: AxiosRequestConfig = { ...config };
  if (signal) {
    // Axios v1 supports AbortController via signal
    finalConfig.signal = signal;
  }
  const { data } = await api.request<T>(finalConfig);
  return data as T;
}

export function withAbort<TArgs extends any[], TReturn>(
  fn: (...args: TArgs) => Promise<TReturn>
) {
  return (...args: TArgs) => {
    const controller = new AbortController();
    const promise = fn(...args.concat([controller.signal]) as TArgs);
    return { promise, cancel: () => controller.abort() };
  };
}
