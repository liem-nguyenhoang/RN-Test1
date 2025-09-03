import React from 'react';
import { View } from 'react-native';
import ProfileForm from '@/features/profile/components/ProfileForm';
import { styles } from './styles';
import type { Profile } from '@/features/profile/models';

type Props = {
  value?: Profile | null;
  onSubmit: (patch: Partial<Profile>) => void | Promise<void>;
  loading?: boolean;
};

export default function ProfileView({ value, onSubmit, loading }: Props) {
  return (
    <View style={styles.container}>
      <ProfileForm value={value} onSubmit={onSubmit} loading={loading} />
    </View>
  );
}
