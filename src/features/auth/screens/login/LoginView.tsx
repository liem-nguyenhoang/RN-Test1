import React from 'react';
import { View } from 'react-native';
import LoginForm from '@/features/auth/components/LoginForm';
import { styles } from './styles';

type Props = {
  loading: boolean;
  onSubmit: (payload: { email: string; password: string }) => void | Promise<void>;
};

export default function LoginView({ loading, onSubmit }: Props) {
  return (
    <View style={styles.container}>
      <LoginForm loading={loading} onSubmit={onSubmit} />
    </View>
  );
}
