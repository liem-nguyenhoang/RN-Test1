import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { User } from '@/features/users/models';
import { theme } from '@/common/theme';

type Props = { user: User; onPress?: () => void };

export default function UserListItem({ user, onPress }: Props) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.row} activeOpacity={0.7}>
      <Text style={styles.name}>{user.name ?? user.email}</Text>
      <Text style={styles.email}>{user.email}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: { padding: 12, borderWidth: 1, borderColor: theme.colors.border, borderRadius: 10 },
  name: { fontWeight: '600' },
  email: { color: theme.colors.muted },
});
