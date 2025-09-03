# Security Hardening Guide

## 1) Token Storage via Keychain (mặc định)
- Sử dụng **react-native-keychain** làm storage cho Zustand persist (`common/services/secure/keychainStorage.ts`).
- iOS: Keychain; Android: Encrypted Shared Preferences/Keystore.
- Có thể bật biometrics khi đọc token (trade-off UX):
```ts
// keychainStorage.ts
// accessControl: Keychain.ACCESS_CONTROL.BIOMETRY_ANY
```
→ Bật sẽ yêu cầu FaceID/TouchID mỗi lần khôi phục token.

## 2) HTTPS bắt buộc ở production
- `apiClient.ts` sẽ throw nếu baseURL là `http://` khi `NODE_ENV === 'production'`.
- Dev HTTP (Android emulator) chỉ nên bật tạm thời.

## 3) SSL Pinning (tuỳ chọn)
- Dùng lib như `react-native-cert-pinner` hoặc `react-native-ssl-pinning` (adapter riêng cho axios/fetch).
- Quản lý certificate hash/certificate rotation cẩn thận, tách config theo môi trường.

## 4) Cleartext Policy (Android)
- **Tắt** cleartext ở release builds. Chỉ bật domain cụ thể khi DEV:
```
android/app/src/main/AndroidManifest.xml
  android:usesCleartextTraffic="false"
  android:networkSecurityConfig="@xml/network_security_config"  # dev only
```
`network_security_config.xml` chỉ cho phép `10.0.2.2` trong môi trường DEV.

## 5) Logging & Telemetry
- Không log headers nhạy cảm (Authorization, Cookies).
- Mask dữ liệu PII trong logs/analytics/crash reports.

## 6) App Lock (tuỳ chọn)
- Kết hợp tính năng **biometric unlock** trước khi hiển thị màn hình có dữ liệu nhạy cảm.
- Dùng `react-native-keychain` để guard luồng đọc token.

## 7) Threat Modeling cơ bản
- Đánh giá rủi ro: thiết bị bị root/jailbreak, MITM, reverse engineering.
- Kết hợp obfuscation (Proguard, Hermes) và kiểm tra Integrity nếu yêu cầu cao.
