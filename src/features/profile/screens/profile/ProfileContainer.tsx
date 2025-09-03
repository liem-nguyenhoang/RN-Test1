import React from 'react';
import { Alert } from 'react-native';
import { useProfile } from '@/features/profile/hooks/useProfile';
import ProfileView from './ProfileView';
import type { Profile } from '@/features/profile/models';

export default function ProfileContainer() {
  const { profile, save, loading } = useProfile();

  const onSubmit = async (patch: Partial<Profile>) => {
    try {
      await save(patch);
      Alert.alert('Success', 'Profile updated');
    } catch (e: any) {
      Alert.alert('Error', e?.response?.data?.message ?? e?.message ?? 'Failed to update');
    }
  };

  return <ProfileView value={profile} onSubmit={onSubmit} loading={loading} />;
}
