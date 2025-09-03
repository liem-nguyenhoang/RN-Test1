import React from 'react';
import UsersListView from './UsersListView';
import { useUsers } from '@/features/users/hooks/useUsers';
import type { NavigationProp } from '@react-navigation/native';
import type { AppStackParamList } from '@/common/navigation/RootNavigator';

type Props = { navigation: NavigationProp<AppStackParamList> };

export default function UsersListContainer({ navigation }: Props) {
  const { items, loading } = useUsers();
  return <UsersListView items={items} loading={loading} onPressItem={(id) => navigation.navigate('UserDetail', { id })} />;
}
