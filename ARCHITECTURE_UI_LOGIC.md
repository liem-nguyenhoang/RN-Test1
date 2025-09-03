# UI / Logic / Styles Separation Guide

Mục tiêu: tăng **tái sử dụng**, **testability**, **đọc hiểu** bằng cách tách:
- **Container** (logic): data-fetching, state, handlers, điều hướng.
- **View** (UI thuần): nhận props, render UI, không side-effects.
- **styles.ts** (styles tách riêng): gom StyleSheet để dễ thay đổi/chia sẻ.

## Cấu trúc mẫu đã áp dụng
- **Auth/Login** → `features/auth/screens/login/{LoginContainer.tsx, LoginView.tsx, styles.ts}`
- **Users/List** → `features/users/screens/list/{UsersListContainer.tsx, UsersListView.tsx, styles.ts}`
- **Users/Detail** → `features/users/screens/detail/{UserDetailContainer.tsx, UserDetailView.tsx, styles.ts}`
- **Profile** → `features/profile/screens/profile/{ProfileContainer.tsx, ProfileView.tsx, styles.ts}`
- **Settings** → `features/settings/screens/settings/{SettingsContainer.tsx, SettingsView.tsx, styles.ts}`
- **Home** → `features/home/screens/home/{HomeView.tsx, styles.ts}`; `HomeScreen.tsx` đóng vai Container.

## Nguyên tắc
- Container dùng hooks (e.g., `useUsers`, `useProfile`), gọi API, chuẩn bị dữ liệu → pass vào View.
- View nhận props thuần, không gọi API hay điều hướng.
- styles.ts chỉ chứa StyleSheet; không trộn business logic.

## Gợi ý mở rộng
- `domain/` trong feature: `models.ts`, `mappers.ts`, `selectors.ts`, `validators.ts`.
- `useCases/` cho quy trình phức tạp (thay vì nhồi hết vào Container).
- Dùng `shared/components/ui/*` cho design system nội bộ.

## Testing gợi ý
- View: snapshot + a11y.
- Container: mock hook/service, test handler & state transitions.
