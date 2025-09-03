import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { styles } from './styles';
import UserListItem from '@/features/users/components/UserListItem';
import EmptyState from '@/features/users/components/EmptyState';
import { useTranslation } from 'react-i18next';
import type { User } from '@/features/users/models';

type Props = {
  items: User[];
  loading: boolean;
  onPressItem: (id: string) => void;
};

export default function UsersListView({ items, loading, onPressItem }: Props) {
  const { t } = useTranslation();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t('users')} {loading ? '(loading...)' : ''}</Text>
      {items.length === 0 && !loading ? <EmptyState /> : null}
      <FlatList
        data={items}
        keyExtractor={(it) => it.id}
        renderItem={({ item }) => (
          <UserListItem user={item} onPress={() => onPressItem(item.id)} />
        )}
        ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
      />
    </View>
  );
}
