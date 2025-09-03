import { useEffect, useState } from 'react';
import { storage } from '@/common/services/storage/asyncStorage';
import type { Prefs } from '@/features/settings/models';

const KEY = 'prefs';

export function usePrefs() {
  const [prefs, setPrefs] = useState<Prefs>({ darkMode: false });
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    storage.get<Prefs>(KEY).then((v) => {
      if (v) setPrefs(v);
      setHydrated(true);
    });
  }, []);

  const save = async (patch: Partial<Prefs>) => {
    const next = { ...prefs, ...patch };
    setPrefs(next);
    await storage.set(KEY, next);
  };

  return { prefs, save, hydrated };
}
