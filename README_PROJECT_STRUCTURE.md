# Project Structure (Secure, Feature-first, Split UI/Logic/Styles)

```
src
├─ app/
│  └─ App.tsx                         # NavigationContainer + RootNavigator + i18n init + ErrorBoundary
├─ env.ts                              # Đọc ENV từ react-native-config
├─ types/
│  ├─ global.d.ts                      # __DEV__, asset modules
│  ├─ navigation.d.ts                  # Augment ReactNavigation params
│  └─ react-native-config.d.ts         # Types cho ENV
├─ common/
│  ├─ components/
│  │  └─ ErrorBoundary.tsx
│  ├─ constants/
│  │  └─ app.ts
│  ├─ navigation/
│  │  ├─ RootNavigator.tsx
│  │  └─ helpers.ts
│  ├─ services/
│  │  ├─ apiClient.ts                  # Axios + refresh queue + chặn HTTP prod
│  │  ├─ apiMiddleware.ts              # request() + withAbort()
│  │  ├─ i18n.ts                        # i18n init (EN/VI)
│  │  ├─ secure/
│  │  │  └─ keychainStorage.ts         # Persist storage bằng Keychain
│  │  └─ storage/
│  │     └─ asyncStorage.ts            # Dữ liệu không nhạy cảm
│  ├─ stores/
│  │  └─ auth/
│  │     └─ auth.store.ts              # Zustand + Keychain persist
│  ├─ theme/
│  │  └─ index.ts
│  ├─ types/
│  │  ├─ brand.ts
│  │  ├─ http.ts
│  │  └─ result.ts
│  └─ utils/
│     ├─ error.ts
│     ├─ logger.ts
│     ├─ debounce.ts
│     └─ date.ts
├─ shared/
│  └─ components/
│     ├─ ui/
│     │  ├─ Button.tsx
│     │  └─ Icon.tsx                   # wrapper cho Ionicons
│     ├─ form/
│     │  └─ TextField.tsx
│     └─ feedback/
│        └─ Loading.tsx
├─ locales/
│  ├─ en/common.json
│  └─ vi/common.json
└─ features/
   ├─ auth/
   │  ├─ api.ts
   │  ├─ models.ts / validators.ts / selectors.ts
   │  ├─ hooks/useLogin.ts
   │  ├─ components/LoginForm.tsx
   │  └─ screens/
   │     ├─ LoginScreen.tsx            # re-export Container
   │     └─ login/
   │        ├─ LoginContainer.tsx      # logic
   │        ├─ LoginView.tsx           # UI
   │        └─ styles.ts               # styles
   ├─ users/
   │  ├─ api.ts / models.ts / validators.ts / selectors.ts
   │  ├─ hooks/useUsers.ts
   │  ├─ components/{UserListItem,EmptyState}.tsx
   │  └─ screens/
   │     ├─ UsersListScreen.tsx        # re-export Container
   │     ├─ list/{UsersListContainer.tsx, UsersListView.tsx, styles.ts}
   │     ├─ UserDetailScreen.tsx       # re-export Container
   │     └─ detail/{UserDetailContainer.tsx, UserDetailView.tsx, styles.ts}
   ├─ profile/
   │  ├─ api.ts / models.ts / validators.ts / selectors.ts / mappers.ts
   │  ├─ hooks/useProfile.ts
   │  ├─ components/ProfileForm.tsx
   │  └─ screens/
   │     ├─ ProfileScreen.tsx          # re-export Container
   │     └─ profile/{ProfileContainer.tsx, ProfileView.tsx, styles.ts}
   └─ settings/
      ├─ models.ts / constants.ts
      ├─ hooks/usePrefs.ts
      ├─ components/PrefRow.tsx
      └─ screens/
         ├─ SettingsScreen.tsx         # re-export Container
         └─ settings/{SettingsContainer.tsx, SettingsView.tsx, styles.ts}
```

## Quy ước chính
- **Feature-first**: mỗi feature tự quản lý `api`, `models`, `hooks`, `components`, `screens`.
- **Tách UI/Logic/Styles** cho mỗi screen để test & tái sử dụng.
- **common/**: hạ tầng dùng chung (store, services, navigation, theme, utils).
- **shared/**: UI thuần tái sử dụng (button, input, loading, icon).
- **i18n**: resource theo ngôn ngữ ở `src/locales/*`.
- **ENV**: lấy từ `react-native-config` qua `src/env.ts`.
