import api from './api';

export const authService = {
  async login(credentials) {
    return await api.post('/auth/login', credentials);
  },

  async register(userData) {
    return await api.post('/auth/register', userData);
  },

  async getMe() {
    return await api.get('/auth/me');
  },

  async forgotPassword(data) {
    return await api.post('/auth/forgot-password', data);
  },
};
