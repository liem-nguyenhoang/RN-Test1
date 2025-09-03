import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import keychainStorage from '@/common/services/secure/keychainStorage';

export type User = { id: string; email: string; name?: string };

type AuthState = {
  accessToken: string | null;
  refreshToken: string | null;
  user: User | null;
  isHydrated: boolean;
  setHydrated: (v: boolean) => void;
  login: (payload: { accessToken: string; refreshToken: string; user: User }) => void;
  setTokens: (payload: { accessToken: string; refreshToken: string | null }) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      accessToken: null,
      refreshToken: null,
      user: null,
      isHydrated: false,
      setHydrated: (v) => set({ isHydrated: v }),
      login: ({ accessToken, refreshToken, user }) => set({ accessToken, refreshToken, user }),
      setTokens: ({ accessToken, refreshToken }) => set({
        accessToken,
        refreshToken: typeof refreshToken === 'string' ? refreshToken : get().refreshToken,
      }),
      logout: () => set({ accessToken: null, refreshToken: null, user: null }),
    }),
    {
      name: 'auth-secure',
      storage: createJSONStorage(() => keychainStorage),
      partialize: (state) => ({
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        user: state.user,
      }),
      onRehydrateStorage: () => (state) => state?.setHydrated(true),
    }
  )
);

export const authState = () => useAuthStore.getState();

export const selectIsAuthed = (s: AuthState) => !!s.accessToken;
export const selectUser = (s: AuthState) => s.user;
