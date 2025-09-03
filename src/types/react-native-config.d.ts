declare module 'react-native-config' {
  interface Config {
    API_BASE_URL?: string;
    APP_LOCALE?: 'en' | 'vi' | string;
  }
  const Config: Config;
  export default Config;
}
