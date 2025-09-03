# Enterprise Feature Checklist

## Architecture
- [ ] Nằm dưới `src/features/<feature-name>/`
- [ ] Tách **Container/View/styles** cho mỗi screen
- [ ] Không import chéo giữa features (chỉ qua `common/` hoặc props)
- [ ] Alias `@/` cho import tuyệt đối

## State & Data
- [ ] UI-only state trong View; business/state chung ở Container/hook/store
- [ ] API đi qua `common/services/apiClient.ts` (không axios rải rác)
- [ ] Kiểu dữ liệu request/response rõ ràng (models.ts)

## i18n & ENV
- [ ] Text hiển thị dùng `t('key')` (không hardcode)
- [ ] ENV đọc từ `react-native-config` (`env.ts`), không hardcode URL

## Security
- [ ] Token persist bằng **Keychain** (không dùng AsyncStorage cho dữ liệu nhạy cảm)
- [ ] Không log token/Authorization
- [ ] Chặn HTTP ở production; cân nhắc SSL pinning nếu yêu cầu cao

## Navigation
- [ ] Khai báo type-safe param list
- [ ] Không điều hướng từ utility sâu; điều hướng từ Container

## Performance
- [ ] Selector/memo khi cần để giảm re-render
- [ ] Danh sách lớn dùng FlatList với key hợp lệ

## UX & A11y
- [ ] Loading/empty/error states rõ ràng
- [ ] Touch target ≥ 44px; placeholderTextColor hợp lý

## Testing & MR
- [ ] Unit test View (snapshot) & Container (mock hooks/service)
- [ ] 401/refresh/offline có kịch bản test
- [ ] Screenshot/GIF demo feature
- [ ] CHANGELOG/version nếu cần
