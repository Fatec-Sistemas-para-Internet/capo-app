// src/context/AuthContext.js
import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext({});

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [userId, setUserId] = useState(null);
  const [userName, setUserName] = useState(null);
  const [onboardingDone, setOnboardingDone] = useState(false);
  const [loading, setLoading] = useState(true); // carregando estado inicial

  // Ao abrir o app, verifica se já existe token salvo
  useEffect(() => {
    async function carregarDados() {
      try {
        const t = await AsyncStorage.getItem('@capo_token');
        const id = await AsyncStorage.getItem('@capo_user_id');
        const name = await AsyncStorage.getItem('@capo_user_name');
        const ob = await AsyncStorage.getItem('@capo_onboarding_done');
        if (t) setToken(t);
        if (id) setUserId(id);
        if (name) setUserName(name);
        if (ob === 'true') setOnboardingDone(true);
      } catch (e) {
        console.log('Erro ao carregar dados do storage:', e);
      } finally {
        setLoading(false);
      }
    }
    carregarDados();
  }, []);

  async function login(tokenRecebido, id, name) {
    await AsyncStorage.setItem('@capo_token', tokenRecebido);
    await AsyncStorage.setItem('@capo_user_id', String(id));
    await AsyncStorage.setItem('@capo_user_name', name);
    setToken(tokenRecebido);
    setUserId(String(id));
    setUserName(name);
  }

  async function finalizarOnboarding() {
    await AsyncStorage.setItem('@capo_onboarding_done', 'true');
    setOnboardingDone(true);
  }

  async function logout() {
    await AsyncStorage.multiRemove([
      '@capo_token',
      '@capo_user_id',
      '@capo_user_name',
      '@capo_onboarding_done',
    ]);
    setToken(null);
    setUserId(null);
    setUserName(null);
    setOnboardingDone(false);
  }

  return (
    <AuthContext.Provider
      value={{ token, userId, userName, onboardingDone, loading, login, logout, finalizarOnboarding }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}