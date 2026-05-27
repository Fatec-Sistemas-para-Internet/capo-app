// src/screens/RegisterScreen.js
import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, Alert, ActivityIndicator,
  KeyboardAvoidingView, Platform, ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';
import api from '../api/client';
import CapoLogo from '../components/CapoLogo';

export default function RegisterScreen({ route, navigation }) {
  const { login, finalizarOnboarding } = useAuth();
  const scores = route.params?.scores || [0, 0, 0, 0];

  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleCadastro() {
    if (!nome.trim() || !email.trim() || !senha.trim()) {
      Alert.alert('Atenção', 'Preencha todos os campos.');
      return;
    }
    setLoading(true);
    try {
      // 1. Criar conta
      const res = await api.post('/api/auth/register', {
        name: nome.trim(),
        email: email.trim().toLowerCase(),
        password: senha,
      });
      const { token, user_id, name } = res.data;

      // 2. Processar onboarding passando o token manualmente no header
      await api.post(
        '/api/onboarding/process',
        { user_id, scores },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // 3. Salvar token e marcar onboarding como feito
      await login(token, user_id, name);
      await finalizarOnboarding();

      // AppNavigator detecta token + onboardingDone e redireciona para Home
    } catch (err) {
      const msg = err.response?.data?.error || err.response?.data?.message || err.message || 'Erro desconhecido';
      const status = err.response?.status || 'sem status';
      Alert.alert('Erro ' + status, msg);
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

          <TouchableOpacity onPress={() => navigation.goBack()} style={s.voltar}>
            <Text style={s.voltarTexto}>← Voltar</Text>
          </TouchableOpacity>

          <View style={s.header}>
            <CapoLogo size={40} />
            <Text style={s.titulo}>Criar conta</Text>
            <Text style={s.subtitulo}>Último passo para começar seu desafio</Text>
          </View>

          <TextInput
            style={s.input}
            placeholder="Seu nome"
            placeholderTextColor="#888"
            value={nome}
            onChangeText={setNome}
            autoCapitalize="words"
          />
          <TextInput
            style={s.input}
            placeholder="E-mail"
            placeholderTextColor="#888"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <TextInput
            style={s.input}
            placeholder="Senha"
            placeholderTextColor="#888"
            value={senha}
            onChangeText={setSenha}
            secureTextEntry
          />

          <TouchableOpacity
            style={[s.botao, loading && { opacity: 0.6 }]}
            onPress={handleCadastro}
            disabled={loading}
          >
            {loading
              ? <ActivityIndicator color="#FFF" />
              : <Text style={s.botaoTexto}>Começar desafio</Text>}
          </TouchableOpacity>

          <TouchableOpacity
            style={s.link}
            onPress={() => navigation.navigate('LoginScreen')}
          >
            <Text style={s.linkTexto}>Já tenho conta → Entrar</Text>
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  container: { flexGrow: 1, padding: 24 },
  voltar: { marginBottom: 20 },
  voltarTexto: { color: '#DB7619', fontSize: 15, fontWeight: '600' },
  header: { alignItems: 'center', marginBottom: 40 },
  titulo: { fontSize: 26, fontWeight: '800', color: '#1A1A1A', marginTop: 12 },
  subtitulo: { fontSize: 14, color: '#888', marginTop: 4, textAlign: 'center' },
  input: {
    borderWidth: 1, borderColor: '#E5E5E5', borderRadius: 12,
    paddingHorizontal: 16, paddingVertical: 14, fontSize: 15,
    color: '#1A1A1A', marginBottom: 14, backgroundColor: '#FAFAFA',
  },
  botao: {
    backgroundColor: '#DB7619', borderRadius: 12,
    paddingVertical: 16, alignItems: 'center', marginTop: 8,
  },
  botaoTexto: { color: '#FFF', fontSize: 16, fontWeight: '700' },
  link: { alignItems: 'center', marginTop: 20, paddingVertical: 8 },
  linkTexto: { color: '#DB7619', fontSize: 14 },
});