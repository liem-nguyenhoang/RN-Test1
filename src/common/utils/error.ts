import { AxiosError } from 'axios';

export type AppError = { message: string; code?: string | number; status?: number };

export function toAppError(err: unknown): AppError {
  if ((err as AxiosError)?.isAxiosError) {
    const ax = err as AxiosError<any>;
    const status = ax.response?.status;
    const code = ax.code ?? status;
    const message =
      (ax.response?.data as any)?.message ||
      ax.message ||
      'Network error';
    return { message, code, status };
  }
  if (err instanceof Error) return { message: err.message };
  return { message: 'Unknown error' };
}
