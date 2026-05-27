// src/api/client.js
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
  timeout: 10000,
});

// Interceptor de request: adiciona o token JWT automaticamente
api.interceptors.request.use(
  async (config) => {
    try {
      const token = await AsyncStorage.getItem('@capo_token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (e) {
      console.log('Erro ao ler token:', e);
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Callback de logout — registrado pelo App.js
let logoutCallback = null;

export function setLogoutCallback(fn) {
  logoutCallback = fn;
}

// Interceptor de response: detecta 401 e faz logout automático
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      try {
        await AsyncStorage.multiRemove([
          '@capo_token',
          '@capo_user_id',
          '@capo_user_name',
          '@capo_onboarding_done',
        ]);
      } catch (e) {
        console.log('Erro ao limpar storage:', e);
      }
      if (logoutCallback) {
        logoutCallback();
      }
    }
    return Promise.reject(error);
  }
);

export default api;