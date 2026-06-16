import { STORAGE_KEYS } from '../constants/appConstants.js';
import { storage } from './storage.js';

export const tokenStorage = {
  getToken() {
    return storage.get(STORAGE_KEYS.AUTH_TOKEN);
  },

  getUser() {
    return storage.get(STORAGE_KEYS.AUTH_USER);
  },

  setSession({ token, user }) {
    storage.set(STORAGE_KEYS.AUTH_TOKEN, token);
    storage.set(STORAGE_KEYS.AUTH_USER, user);
  },

  clearSession() {
    storage.remove(STORAGE_KEYS.AUTH_TOKEN);
    storage.remove(STORAGE_KEYS.AUTH_USER);
  },
};
