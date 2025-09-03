import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { ENV } from '@/env';

import en_common from '@/locales/en/common.json';
import vi_common from '@/locales/vi/common.json';

const resources = {
  en: { common: en_common },
  vi: { common: vi_common },
} as const;

void i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: ENV.APP_LOCALE,
    fallbackLng: 'en',
    ns: ['common'],
    defaultNS: 'common',
    interpolation: { escapeValue: false },
  });

export default i18n;
