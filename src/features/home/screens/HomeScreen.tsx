import React, { useEffect, useState } from 'react';
import HomeView from './home/HomeView';
import api from '@/common/services/apiClient';
import { useAuthStore } from '@/common/stores/auth/auth.store';
import { useTranslation } from 'react-i18next';

export default function HomeContainer() {
  const logout = useAuthStore(s => s.logout);
  const user = useAuthStore(s => s.user);
  const [me, setMe] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    const fetchMe = async () => {
      try {
        setLoading(true);
        const { data } = await api.get('/me');
        setMe(data);
      } finally {
        setLoading(false);
      }
    };
    fetchMe();
  }, []);

  const title = t('hello_user', { name: user?.name ?? user?.email ?? 'there' }) + ' 👋';
  const body = loading ? 'Loading profile...' : JSON.stringify(me, null, 2);
  return <HomeView title={title} body={body} onLogout={logout} />;
}
