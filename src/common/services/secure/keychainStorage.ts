import * as Keychain from 'react-native-keychain';
import type { StateStorage } from 'zustand/middleware';

/**
 * Keychain-backed storage that implements Zustand's StateStorage interface.
 * - iOS: Keychain
 * - Android: Encrypted Shared Preferences / Keystore (handled by react-native-keychain)
 */
export const keychainStorage: StateStorage = {
  getItem: async (name) => {
    try {
      const creds = await Keychain.getGenericPassword({ service: name });
      return creds ? creds.password : null;
    } catch {
      return null;
    }
  },
  setItem: async (name, value) => {
    await Keychain.setGenericPassword('u', value, {
      service: name,
      accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
      // Uncomment to require biometrics each read (UX trade-off):
      // accessControl: Keychain.ACCESS_CONTROL.BIOMETRY_ANY,
    });
  },
  removeItem: async (name) => {
    try {
      await Keychain.resetGenericPassword({ service: name });
    } catch {}
  },
};

export default keychainStorage;
