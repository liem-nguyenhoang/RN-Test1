/** Discriminated union Result type for better error handling */
export type Ok<T> = { ok: true; data: T };
export type Err<E = unknown> = { ok: false; error: E };
export type Result<T, E = unknown> = Ok<T> | Err<E>;

export const ok = <T>(data: T): Ok<T> => ({ ok: true, data });
export const err = <E = unknown>(error: E): Err<E> => ({ ok: false, error });
