import api from './api';

export const authService = {
  async pharmacyLogin(credentials) {
    return await api.post('/auth/pharmacy-login', credentials);
  },

  async registerPharmacy(payload) {
    return await api.post('/auth/register-pharmacy', payload);
  },

  async getMe() {
    return await api.get('/auth/me');
  },
};
