import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../constants/config';

export const storage = {
  setToken: async (token: string) => {
    await AsyncStorage.setItem(STORAGE_KEYS.USER_TOKEN, token);
  },

  getToken: async () => {
    return await AsyncStorage.getItem(STORAGE_KEYS.USER_TOKEN);
  },

  removeToken: async () => {
    await AsyncStorage.removeItem(STORAGE_KEYS.USER_TOKEN);
  },

  setUserData: async (data: any) => {
    await AsyncStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(data));
  },

  getUserData: async () => {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.USER_DATA);
    return data ? JSON.parse(data) : null;
  },

  removeUserData: async () => {
    await AsyncStorage.removeItem(STORAGE_KEYS.USER_DATA);
  },

  setThemeMode: async (isDark: boolean) => {
    await AsyncStorage.setItem(STORAGE_KEYS.THEME_MODE, isDark ? 'dark' : 'light');
  },

  getThemeMode: async () => {
    const mode = await AsyncStorage.getItem(STORAGE_KEYS.THEME_MODE);
    return mode === 'dark';
  },

  setBackupData: async (data: any) => {
    await AsyncStorage.setItem(STORAGE_KEYS.BACKUP_DATA, JSON.stringify(data));
  },

  getBackupData: async () => {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.BACKUP_DATA);
    return data ? JSON.parse(data) : null;
  },

  clearAll: async () => {
    await AsyncStorage.multiRemove([
      STORAGE_KEYS.USER_TOKEN,
      STORAGE_KEYS.USER_DATA,
      STORAGE_KEYS.THEME_MODE,
      STORAGE_KEYS.AVATAR_URI,
    ]);
  },

  setAvatarUri: async (uri: string) => {
    await AsyncStorage.setItem(STORAGE_KEYS.AVATAR_URI, uri);
  },

  getAvatarUri: async (): Promise<string | null> => {
    return await AsyncStorage.getItem(STORAGE_KEYS.AVATAR_URI);
  },

  removeAvatarUri: async () => {
    await AsyncStorage.removeItem(STORAGE_KEYS.AVATAR_URI);
  },
};
