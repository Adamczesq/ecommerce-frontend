import { defineStore } from 'pinia';
import apiClient from '@/apiClient.js';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('token') || null,
    user: null,
    registerError: null
  }),
  getters: {
    isLoggedIn: (state) => !!state.token
  },
  actions: {
    async login(username, password) {
      try {
        const response = await apiClient.post('/api/auth/login', { username, password });
        this.token = response.data.token;
        localStorage.setItem('token', response.data.token);

        return true;
      } catch (error) {
        console.error('Błąd logowania:', error);
        return false;
      }
    },
    async register(username, password, email) {
      this.registerError = null;
      try {
        const response = await apiClient.post('/api/users/register', {
          username,
          password,
          email
        });
        return { success: true, message: response.data };
      } catch (error) {
        this.registerError = error.response?.data || 'Wystąpił błąd sieci.';
        console.error('Błąd rejestracji:', error);
        return { success: false, message: this.registerError };
      }
    },
    logout() {
      this.token = null;
      this.user = null;
      localStorage.removeItem('token');
    },
  }
});
