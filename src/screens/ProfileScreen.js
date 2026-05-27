// src/screens/ProfileScreen.js
import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  ActivityIndicator, Alert, ScrollView, RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';
import api from '../api/client';

const NIVEIS = {
  1: { label: 'Iniciante', cor: '#4CAF50' },
  2: { label: 'Intermediário', cor: '#FF9800' },
  3: { label: 'Avançado', cor: '#F44336' },
};

export default function ProfileScreen({ route }) {
  const { userId, logout } = useAuth();
  const [perfil, setPerfil] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [nivelSelecionado, setNivelSelecionado] = useState(null);
  const [salvando, setSalvando] = useState(false);

  const scrollRef = useRef(null);
  const nivelRef = useRef(null);

  const carregarPerfil = useCallback(async (isRefresh = false) => {
    if (!isRefresh) setLoading(true);
    try {
      const res = await api.get(`/api/profile/${userId}`);
      setPerfil(res.data);
      setNivelSelecionado(res.data.level_id);
    } catch (err) {
      Alert.alert('Erro', 'Não foi possível carregar o perfil.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [userId]);

  useEffect(() => {
    carregarPerfil();
  }, [carregarPerfil]);

  // Scroll automático até a seção de nível se vier da PreWorkoutScreen
  useEffect(() => {
    if (route.params?.scrollToLevel && nivelRef.current && scrollRef.current) {
      setTimeout(() => {
        nivelRef.current.measureLayout(
          scrollRef.current,
          (x, y) => {
            scrollRef.current.scrollTo({ y, animated: true });
          },
          () => {}
        );
      }, 500);
    }
  }, [loading, route.params?.scrollToLevel]);

  function onRefresh() {
    setRefreshing(true);
    carregarPerfil(true);
  }

  async function salvarNivel() {
    if (nivelSelecionado === perfil.level_id) {
      Alert.alert('Atenção', 'Você já está nesse nível.');
      return;
    }
    setSalvando(true);
    try {
      await api.put(`/api/profile/${userId}/level`, { level_id: nivelSelecionado });
      setPerfil((prev) => ({ ...prev, level_id: nivelSelecionado }));
      Alert.alert('✅ Nível atualizado', `Seu nível foi alterado para ${NIVEIS[nivelSelecionado].label}.`);
    } catch (err) {
      Alert.alert('Erro', 'Não foi possível alterar o nível.');
    } finally {
      setSalvando(false);
    }
  }

  function confirmarLogout() {
    Alert.alert(
      'Sair da conta',
      'Tem certeza que deseja sair?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Sair', style: 'destructive', onPress: logout },
      ]
    );
  }

  if (loading) {
    return (
      <View style={s.loadingContainer}>
        <ActivityIndicator size="large" color="#DB7619" />
      </View>
    );
  }

  const inicialNome = perfil?.name?.charAt(0).toUpperCase() || '?';
  const nivelAtual = NIVEIS[perfil?.level_id] || NIVEIS[1];

  return (
    <SafeAreaView style={s.safe}>
      <ScrollView
        ref={scrollRef}
        style={s.scroll}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#DB7619" />}
      >
        {/* Cabeçalho */}
        <View style={s.header}>
          <Text style={s.titulo}>Perfil</Text>
        </View>

        {/* Card do usuário */}
        <View style={s.cardUsuario}>
          <View style={s.avatar}>
            <Text style={s.avatarLetra}>{inicialNome}</Text>
          </View>
          <View style={s.usuarioInfo}>
            <Text style={s.usuarioNome}>{perfil?.name}</Text>
            <Text style={s.usuarioEmail}>{perfil?.email}</Text>
          </View>
        </View>

        {/* Stats */}
        <View style={s.statsContainer}>
          <View style={s.statItem}>
            <Text style={s.statValor}>🔥 {perfil?.streak_days || 0}</Text>
            <Text style={s.statLabel}>
              {perfil?.streak_days === 1 ? 'dia seguido' : 'dias seguidos'}
            </Text>
          </View>
          <View style={s.statDivisor} />
          <View style={s.statItem}>
            <View style={[s.nivelBadge, { backgroundColor: nivelAtual.cor + '20', borderColor: nivelAtual.cor }]}>
              <Text style={[s.nivelBadgeTexto, { color: nivelAtual.cor }]}>{nivelAtual.label}</Text>
            </View>
            <Text style={s.statLabel}>nível atual</Text>
          </View>
        </View>

        {/* Seção de nível — ref para scroll automático */}
        <View ref={nivelRef}>
          <Text style={s.secaoTitulo}>Nível de Dificuldade</Text>
          <Text style={s.secaoSubtitulo}>
            Mudar o nível afeta os exercícios e os tempos do seu treino diário.
          </Text>

          {Object.entries(NIVEIS).map(([id, info]) => {
            const ativo = nivelSelecionado === Number(id);
            return (
              <TouchableOpacity
                key={id}
                style={[s.nivelCard, ativo && { borderColor: info.cor, backgroundColor: info.cor + '15' }]}
                onPress={() => setNivelSelecionado(Number(id))}
              >
                <View style={[s.nivelDot, { backgroundColor: info.cor }]} />
                <Text style={[s.nivelCardTexto, ativo && { color: info.cor, fontWeight: '700' }]}>
                  {info.label}
                </Text>
                {ativo && <Text style={[s.nivelAtivo, { color: info.cor }]}>✓ selecionado</Text>}
              </TouchableOpacity>
            );
          })}

          {/* Botão salvar nível */}
          <TouchableOpacity
            style={[s.botaoSalvar, salvando && { opacity: 0.6 }]}
            onPress={salvarNivel}
            disabled={salvando}
          >
            {salvando
              ? <ActivityIndicator color="#FFF" />
              : <Text style={s.botaoSalvarTexto}>Salvar Nível</Text>}
          </TouchableOpacity>
        </View>

        {/* Botão logout */}
        <TouchableOpacity style={s.botaoLogout} onPress={confirmarLogout}>
          <Text style={s.botaoLogoutTexto}>Sair</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  scroll: { flex: 1 },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFFFFF' },
  header: { paddingHorizontal: 24, paddingTop: 20, paddingBottom: 8 },
  titulo: { fontSize: 26, fontWeight: '800', color: '#1A1A1A' },
  cardUsuario: {
    flexDirection: 'row', alignItems: 'center',
    marginHorizontal: 24, marginVertical: 20,
    padding: 20, borderRadius: 16,
    backgroundColor: '#FAFAFA', borderWidth: 1, borderColor: '#E5E5E5',
  },
  avatar: {
    width: 56, height: 56, borderRadius: 28,
    backgroundColor: '#DB7619', justifyContent: 'center', alignItems: 'center',
    marginRight: 16,
  },
  avatarLetra: { color: '#FFFFFF', fontSize: 24, fontWeight: '800' },
  usuarioInfo: { flex: 1 },
  usuarioNome: { fontSize: 18, fontWeight: '700', color: '#1A1A1A', marginBottom: 4 },
  usuarioEmail: { fontSize: 13, color: '#888' },
  statsContainer: {
    flexDirection: 'row', marginHorizontal: 24, marginBottom: 32,
    backgroundColor: '#FAFAFA', borderRadius: 16, padding: 20,
    borderWidth: 1, borderColor: '#E5E5E5',
  },
  statItem: { flex: 1, alignItems: 'center' },
  statValor: { fontSize: 20, fontWeight: '800', color: '#1A1A1A', marginBottom: 6 },
  statLabel: { fontSize: 11, color: '#888', textTransform: 'uppercase', letterSpacing: 0.5 },
  statDivisor: { width: 1, backgroundColor: '#E5E5E5', marginHorizontal: 8 },
  nivelBadge: {
    borderRadius: 20, borderWidth: 1.5,
    paddingHorizontal: 12, paddingVertical: 4, marginBottom: 6,
  },
  nivelBadgeTexto: { fontSize: 14, fontWeight: '700' },
  secaoTitulo: { fontSize: 16, fontWeight: '800', color: '#1A1A1A', marginBottom: 6, paddingHorizontal: 24 },
  secaoSubtitulo: { fontSize: 13, color: '#888', marginBottom: 16, lineHeight: 18, paddingHorizontal: 24 },
  nivelCard: {
    flexDirection: 'row', alignItems: 'center',
    borderWidth: 1.5, borderColor: '#E5E5E5', borderRadius: 12,
    padding: 16, marginBottom: 10, backgroundColor: '#FFFFFF',
    marginHorizontal: 24,
  },
  nivelDot: { width: 10, height: 10, borderRadius: 5, marginRight: 12 },
  nivelCardTexto: { flex: 1, fontSize: 15, color: '#1A1A1A', fontWeight: '500' },
  nivelAtivo: { fontSize: 13, fontWeight: '600' },
  botaoSalvar: {
    backgroundColor: '#DB7619', borderRadius: 12,
    paddingVertical: 16, alignItems: 'center',
    marginHorizontal: 24, marginTop: 8, marginBottom: 32,
  },
  botaoSalvarTexto: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  botaoLogout: {
    marginHorizontal: 24, borderWidth: 1.5, borderColor: '#FF3B30',
    borderRadius: 12, paddingVertical: 14, alignItems: 'center',
  },
  botaoLogoutTexto: { color: '#FF3B30', fontSize: 15, fontWeight: '700' },
});