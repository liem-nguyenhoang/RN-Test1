import React from 'react';
import { View, Text } from 'react-native';
import Button from '@/shared/components/ui/Button';
import { styles } from './styles';

type Props = {
  title: string;
  body: string;
  onLogout: () => void;
};

export default function HomeView({ title, body, onLogout }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={{ marginBottom: 16 }}>{body}</Text>
      <Button label="Logout" onPress={onLogout} />
    </View>
  );
}
