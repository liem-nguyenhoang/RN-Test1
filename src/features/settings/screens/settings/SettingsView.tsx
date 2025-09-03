import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import PrefRow from '@/features/settings/components/PrefRow';
import Icon from '@/shared/components/ui/Icon';

type Props = {
  title: string;
  darkMode: boolean;
  onToggleDark: (v: boolean) => void;
  language: string;
  onToggleLanguage: () => void;
  t: (key: string) => string;
};

export default function SettingsView({ title, darkMode, onToggleDark, language, onToggleLanguage, t }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <PrefRow label={t('dark_mode')} value={darkMode} onValueChange={onToggleDark} />
      <View style={{ height: 16 }} />
      <TouchableOpacity onPress={onToggleLanguage} style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Icon name="language" size={20} />
        <Text style={{ marginLeft: 8 }}>Switch language: {language}</Text>
      </TouchableOpacity>
    </View>
  );
}
