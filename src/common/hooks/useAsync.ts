import { useCallback, useState } from 'react';

/**
 * Generic async hook with typed result.
 */
export function useAsync<TArgs extends any[], TRes>(
  fn: (...args: TArgs) => Promise<TRes>
) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<unknown>(null);
  const [value, setValue] = useState<TRes | null>(null);

  const run = useCallback(async (...args: TArgs) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fn(...args);
      setValue(res);
      return res;
    } catch (e) {
      setError(e);
      throw e;
    } finally {
      setLoading(false);
    }
  }, [fn]);

  return { loading, error, value, run };
}
