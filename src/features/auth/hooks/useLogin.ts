import { useState } from 'react';
import { login, LoginPayload } from '@/features/auth/api';
import { useAuthStore } from '@/common/stores/auth/auth.store';

export function useLogin() {
  const [loading, setLoading] = useState(false);
  const doLogin = useAuthStore(s => s.login);

  const submit = async (payload: LoginPayload) => {
    setLoading(true);
    try {
      const res = await login(payload);
      doLogin(res);
      return { ok: true as const };
    } catch (e) {
      return { ok: false as const, error: e };
    } finally {
      setLoading(false);
    }
  };

  return { loading, submit };
}
