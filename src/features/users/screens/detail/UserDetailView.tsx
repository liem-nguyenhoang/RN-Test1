import React from 'react';
import { View, Text } from 'react-native';
import { styles } from './styles';

type Props = {
  title: string;
  content: string;
};

export default function UserDetailView({ title, content }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text>{content}</Text>
    </View>
  );
}
