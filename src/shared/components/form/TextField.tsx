import React from 'react';
import { View, Text, TextInput, StyleSheet, TextInputProps } from 'react-native';
import { theme } from '@/common/theme';

type Props = TextInputProps & { label?: string; error?: string };

export default function TextField({ label, error, style, ...rest }: Props) {
  return (
    <View style={styles.container}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <TextInput
        {...rest}
        style={[styles.input, error && styles.inputError, style]}
        placeholderTextColor={theme.colors.muted}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: theme.spacing(2) },
  label: { marginBottom: 8, color: theme.colors.text, fontWeight: '600' },
  input: { borderWidth: 1, borderColor: theme.colors.border, borderRadius: 10, padding: 12 },
  inputError: { borderColor: 'red' },
  error: { color: 'red', marginTop: 6 }
});
