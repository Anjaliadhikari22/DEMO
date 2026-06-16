import apiClient from './apiClient.js';

export const authService = {
  async login(credentials) {
    const { data } = await apiClient.post('/auth/login', credentials);
    return data;
  },

  async verifyLoginOtp(payload) {
    const { data } = await apiClient.post('/auth/verify-login-otp', payload);
    return data;
  },

  async register(payload) {
    const { data } = await apiClient.post('/auth/register', payload);
    return data;
  },

  async verifyRegisterOtp(payload) {
    const { data } = await apiClient.post('/auth/verify-register-otp', payload);
    return data;
  },

  async getProfile() {
    const { data } = await apiClient.get('/auth/profile');
    return data;
  },
};
