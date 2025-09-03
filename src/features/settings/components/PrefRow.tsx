import React from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';
import { theme } from '@/common/theme';

type Props = { label: string; value: boolean; onValueChange: (v: boolean) => void };

export default function PrefRow({ label, value, onValueChange }: Props) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Switch value={value} onValueChange={onValueChange} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12 },
  label: { fontSize: 16 },
});
