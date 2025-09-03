import { useEffect, useState } from 'react';
import { getUsers, getUser, User } from '@/features/users/api';

export function useUsers() {
  const [items, setItems] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const run = async () => {
      try {
        setLoading(true);
        const data = await getUsers();
        setItems(data);
      } catch (e: any) {
        setError(e?.message ?? 'Failed to load users');
      } finally {
        setLoading(false);
      }
    };
    run();
  }, []);

  return { items, loading, error };
}

export function useUser(id: string) {
  const [item, setItem] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const run = async () => {
      try {
        setLoading(true);
        const data = await getUser(id);
        setItem(data);
      } catch (e: any) {
        setError(e?.message ?? 'Failed to load user');
      } finally {
        setLoading(false);
      }
    };
    run();
  }, [id]);

  return { item, loading, error };
}
