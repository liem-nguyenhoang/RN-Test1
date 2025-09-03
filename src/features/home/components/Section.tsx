import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '@/common/theme';

type Props = { title: string; children?: React.ReactNode };

export default function Section({ title, children }: Props) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>{title}</Text>
      <View style={{ marginTop: theme.spacing(1) }}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: theme.spacing(2) },
  title: { fontSize: 18, fontWeight: '700' },
});
