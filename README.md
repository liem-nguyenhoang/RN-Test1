# React Native Enterprise Feature Template — SECURE
**Axios + React Navigation + Zustand (Keychain)** với kiến trúc **feature-first**.  
Đã sẵn **.env (react-native-config)**, **i18n (EN/VI)**, **vector icons**, và mẫu tách **UI / logic / styles** cho từng màn hình.

## Tính năng nổi bật
- **Bảo mật**: Token lưu bằng **Keychain** (Zustand persist), chặn HTTP ở production, refresh queue an toàn.
- **Kiến trúc lớn**: `common/` (infra), `shared/` (UI tái sử dụng), `features/*` (domain).  
- **ENV**: `.env.development`, `.env.production`, `.env.example` (qua `react-native-config`).
- **i18n**: `i18next + react-i18next` với EN/VI, hỗ trợ đổi ngôn ngữ runtime.
- **Icons**: `react-native-vector-icons` (wrapper `Icon`).
- **TypeScript nâng cao**: global types, strict TS, Result/branded types.
- **Tách UI/Logic/Styles**: mỗi màn hình có `Container` (logic), `View` (UI), `styles.ts`.

## Bắt đầu
1. Cài deps:
```bash
yarn
yarn add axios zustand @react-navigation/native @react-navigation/native-stack react-native-keychain @react-native-async-storage/async-storage
yarn add react-native-config i18next react-i18next react-native-vector-icons
yarn add react-native-screens react-native-safe-area-context
cd ios && pod install
```
2. Tạo `.env` từ `.env.example`. Thiết lập:
```
API_BASE_URL=...
APP_LOCALE=en # hoặc vi
```
3. Entrypoint trong dự án của bạn trỏ tới `src/app/App`:
```ts
import { AppRegistry } from 'react-native';
import App from './src/app/App';
import { name as appName } from './app.json';
AppRegistry.registerComponent(appName, () => App);
```
4. Chạy:
```bash
yarn android
# hoặc
yarn ios
```

## Cấu trúc thư mục chính
Xem chi tiết ở **README_PROJECT_STRUCTURE.md** và **ARCHITECTURE_UI_LOGIC.md**.

## Tài liệu liên quan
- `SECURITY.md` – checklist & hướng dẫn tăng cường bảo mật (Keychain, SSL pinning, cleartext policy)
- `CHECKLIST_FEATURES.md` – tiêu chuẩn MR/QA theo feature
- `ARCHITECTURE_UI_LOGIC.md` – hướng dẫn tách UI/logic/styles
