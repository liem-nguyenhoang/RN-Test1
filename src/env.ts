import Config from 'react-native-config';

// Fallbacks if env vars are missing
const API_BASE_URL = Config.API_BASE_URL ?? 'https://api.example.com';
const APP_LOCALE = (Config.APP_LOCALE ?? 'en') as 'en' | 'vi';

export const ENV = {
  API_BASE_URL,
  APP_LOCALE,
};
