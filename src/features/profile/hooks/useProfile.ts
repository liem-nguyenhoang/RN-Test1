import { useEffect, useState } from 'react';
import { getMe, updateMe } from '@/features/profile/api';
import type { Profile } from '@/features/profile/models';

export function useProfile() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const run = async () => {
      setLoading(true);
      try {
        const p = await getMe();
        setProfile(p);
      } finally {
        setLoading(false);
      }
    };
    run();
  }, []);

  const save = async (payload: Partial<Profile>) => {
    const res = await updateMe(payload);
    setProfile(res);
    return res;
  };

  return { profile, setProfile, loading, save };
}
