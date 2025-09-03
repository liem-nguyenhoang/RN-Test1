# Users Feature
- Screens: `UsersListScreen`, `UserDetailScreen`
- Components: `UserListItem`
- Hooks: `useUsers`, `useUser`
- API: `getUsers`, `getUser(id)`

- Selectors: `selectors.ts` (e.g., `selectUserLabel`)
- Validators: `validators.ts`
- Empty UI: `components/EmptyState.tsx`


## Screens (split)
- List: `screens/UsersListScreen.tsx` → `screens/list/{UsersListContainer.tsx, UsersListView.tsx, styles.ts}`
- Detail: `screens/UserDetailScreen.tsx` → `screens/detail/{UserDetailContainer.tsx, UserDetailView.tsx, styles.ts}`
