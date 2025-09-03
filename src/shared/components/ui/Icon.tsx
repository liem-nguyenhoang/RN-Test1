import React from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { TextStyle } from 'react-native';

type Props = {
  name: string;
  size?: number;
  color?: string;
  style?: TextStyle;
};

export default function Icon({ name, size = 20, color, style }: Props) {
  return <Ionicons name={name as any} size={size} color={color} style={style} />;
}
