// src/screens/LoginScreen.js
import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, Alert, ActivityIndicator,
  SafeAreaView, KeyboardAvoidingView, Platform, ScrollView,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import api from '../api/client';
import CapoLogo from '../components/CapoLogo';

export default function LoginScreen({ navigation }) {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    if (!email.trim() || !senha.trim()) {
      Alert.alert('Atenção', 'Preencha e-mail e senha.');
      return;
    }
    setLoading(true);
    try {
      const res = await api.post('/api/auth/login', {
        email: email.trim().toLowerCase(),
        password: senha,
      });
      const { token, user_id, name } = res.data;
      await login(token, user_id, name);
      // AppNavigator redireciona automaticamente ao detectar o token
    } catch (err) {
      const msg = err.response?.data?.error || 'E-mail ou senha incorretos.';
      Alert.alert('Erro', msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={s.safe}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={s.container} keyboardShouldPersistTaps="handled">
          <View style={s.header}>
            <CapoLogo size={40} />
            <Text style={s.titulo}>Bem-vindo de volta</Text>
            <Text style={s.subtitulo}>Entre para continuar seu desafio</Text>
          </View>

          <TextInput
            style={s.input}
            placeholder="E-mail"
            placeholderTextColor="#888"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <View style={s.senhaContainer}>
            <TextInput
              style={s.senhaInput}
              placeholder="Senha"
              placeholderTextColor="#888"
              value={senha}
              onChangeText={setSenha}
              secureTextEntry={!mostrarSenha}
            />
            <TouchableOpacity onPress={() => setMostrarSenha(!mostrarSenha)} style={s.toggle}>
              <Text style={s.toggleTexto}>{mostrarSenha ? 'Ocultar' : 'Mostrar'}</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={[s.botao, loading && { opacity: 0.6 }]}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading
              ? <ActivityIndicator color="#FFF" />
              : <Text style={s.botaoTexto}>Entrar</Text>}
          </TouchableOpacity>

          <TouchableOpacity
            style={s.link}
            onPress={() => navigation.navigate('RegisterScreen')}
          >
            <Text style={s.linkTexto}>Não tenho conta → Criar conta</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  container: { flexGrow: 1, padding: 24, justifyContent: 'center' },
  header: { alignItems: 'center', marginBottom: 40 },
  titulo: { fontSize: 26, fontWeight: '800', color: '#1A1A1A', marginTop: 12 },
  subtitulo: { fontSize: 14, color: '#888', marginTop: 4 },
  input: {
    borderWidth: 1, borderColor: '#E5E5E5', borderRadius: 12,
    paddingHorizontal: 16, paddingVertical: 14, fontSize: 15,
    color: '#1A1A1A', marginBottom: 14, backgroundColor: '#FAFAFA',
  },
  senhaContainer: {
    flexDirection: 'row', alignItems: 'center',
    borderWidth: 1, borderColor: '#E5E5E5', borderRadius: 12,
    backgroundColor: '#FAFAFA', marginBottom: 14,
  },
  senhaInput: { flex: 1, paddingHorizontal: 16, paddingVertical: 14, fontSize: 15, color: '#1A1A1A' },
  toggle: { paddingHorizontal: 14 },
  toggleTexto: { color: '#DB7619', fontSize: 13, fontWeight: '600' },
  botao: {
    backgroundColor: '#DB7619', borderRadius: 12,
    paddingVertical: 16, alignItems: 'center', marginTop: 8,
  },
  botaoTexto: { color: '#FFF', fontSize: 16, fontWeight: '700' },
  link: { alignItems: 'center', marginTop: 20, paddingVertical: 8 },
  linkTexto: { color: '#DB7619', fontSize: 14 },
});