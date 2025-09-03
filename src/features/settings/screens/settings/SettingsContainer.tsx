import React from 'react';
import { useTranslation } from 'react-i18next';
import { usePrefs } from '@/features/settings/hooks/usePrefs';
import SettingsView from './SettingsView';

export default function SettingsContainer() {
  const { prefs, save } = usePrefs();
  const { t, i18n } = useTranslation();

  return (
    <SettingsView
      title={t('settings')}
      darkMode={prefs.darkMode}
      onToggleDark={(v) => save({ darkMode: v })}
      language={i18n.language}
      onToggleLanguage={() => i18n.changeLanguage(i18n.language === 'en' ? 'vi' : 'en')}
      t={t}
    />
  );
}
