import React from 'react';
import { Alert } from 'react-native';
import { useLogin } from '@/features/auth/hooks/useLogin';
import LoginView from './LoginView';

export default function LoginContainer() {
  const { loading, submit } = useLogin();

  const onSubmit = async (payload: { email: string; password: string }) => {
    const res = await submit(payload);
    if (!res.ok) {
      Alert.alert('Login failed', 'Please check your credentials and try again.');
    }
  };

  return <LoginView loading={loading} onSubmit={onSubmit} />;
}
