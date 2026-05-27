// src/screens/ProgressScreen.js
import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  ActivityIndicator, Alert, RefreshControl, TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';
import api from '../api/client';

const TOTAL_DIAS = 21;
const SEMANAS = [
  { label: 'Semana 1', dias: [1, 2, 3, 4, 5, 6, 7] },
  { label: 'Semana 2', dias: [8, 9, 10, 11, 12, 13, 14] },
  { label: 'Semana 3', dias: [15, 16, 17, 18, 19, 20, 21] },
];

export default function ProgressScreen() {
  const { userId } = useAuth();
  const [diasConcluidos, setDiasConcluidos] = useState([]);
  const [streakDays, setStreakDays] = useState(0);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const carregarDados = useCallback(async (isRefresh = false) => {
    if (!isRefresh) setLoading(true);
    try {
      const [progressRes, profileRes] = await Promise.all([
        api.get(`/api/progress/${userId}`),
        api.get(`/api/profile/${userId}`),
      ]);
      const unique = [...new Set(progressRes.data.completed_days || [])];
      setDiasConcluidos(unique);
      setStreakDays(profileRes.data.streak_days || 0);
    } catch (err) {
      Alert.alert('Erro', 'Não foi possível carregar o progresso.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [userId]);

  useEffect(() => {
    carregarDados();
  }, [carregarDados]);

  function onRefresh() {
    setRefreshing(true);
    carregarDados(true);
  }

  const totalConcluidos = diasConcluidos.length;
  const porcentagem = Math.round((totalConcluidos / TOTAL_DIAS) * 100);
  const diaAtual = (streakDays % 21) + 1;

  if (loading) {
    return (
      <View style={s.loadingContainer}>
        <ActivityIndicator size="large" color="#DB7619" />
      </View>
    );
  }

  return (
    <SafeAreaView style={s.safe}>
      <ScrollView
        style={s.scroll}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#DB7619" />}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={s.header}>
          <Text style={s.titulo}>Progresso</Text>
          <Text style={s.subtitulo}>Desafio 21 dias</Text>
        </View>

        {/* Dia atual destaque */}
        <View style={s.diaAtualContainer}>
          <View style={s.diaAtualEsquerda}>
            <Text style={s.diaAtualLabel}>Você está no</Text>
            <Text style={s.diaAtualNumero}>Dia {diaAtual}</Text>
            <Text style={s.diaAtualSubtitulo}>de 21</Text>
          </View>
          <View style={s.diaAtualDireita}>
            <View style={s.streakCard}>
              <Text style={s.streakEmoji}>🔥</Text>
              <Text style={s.streakValor}>{streakDays}</Text>
              <Text style={s.streakLabel}>{streakDays === 1 ? 'dia' : 'dias'}</Text>
            </View>
          </View>
        </View>

        {/* Barra de progresso */}
        <View style={s.progressoContainer}>
          <View style={s.progressoTopo}>
            <Text style={s.progressoTexto}>{totalConcluidos} de {TOTAL_DIAS} dias concluídos</Text>
            <Text style={s.progressoPorcentagem}>{porcentagem}%</Text>
          </View>
          <View style={s.barraFundo}>
            <View style={[s.barraPreenchida, { width: `${porcentagem}%` }]} />
          </View>
        </View>

        {/* Calendário por semanas */}
        {SEMANAS.map((semana) => {
          const semanaTemConcluido = semana.dias.some(d => diasConcluidos.includes(d));
          const semanaAtual = semana.dias.includes(diaAtual);

          return (
            <View key={semana.label} style={s.semanaContainer}>
              {/* Header da semana */}
              <View style={s.semanaHeader}>
                <Text style={[s.semanaLabel, semanaAtual && s.semanaLabelAtual]}>
                  {semana.label}
                </Text>
                {semanaAtual && (
                  <View style={s.semanaAtualBadge}>
                    <Text style={s.semanaAtualBadgeTexto}>atual</Text>
                  </View>
                )}
                {semanaTemConcluido && !semanaAtual && (
                  <Text style={s.semanaConcluidos}>
                    {semana.dias.filter(d => diasConcluidos.includes(d)).length}/7
                  </Text>
                )}
              </View>

              {/* Grid 7 dias */}
              <View style={s.semanaGrid}>
                {semana.dias.map((dia) => {
                  const concluido = diasConcluidos.includes(dia);
                  const isHoje = dia === diaAtual;
                  const futuro = dia > diaAtual && !concluido;

                  return (
                    <View
                      key={dia}
                      style={[
                        s.diaCell,
                        concluido && s.diaCellConcluido,
                        isHoje && s.diaCellHoje,
                        futuro && s.diaCellFuturo,
                      ]}
                    >
                      <Text style={[
                        s.diaCellNro,
                        concluido && s.diaCellNroConcluido,
                        isHoje && s.diaCellNroHoje,
                        futuro && s.diaCellNroFuturo,
                      ]}>
                        {dia}
                      </Text>
                      {concluido && <Text style={s.diaCellCheck}>✓</Text>}
                      {isHoje && !concluido && <Text style={s.diaCellHojeTexto}>•</Text>}
                    </View>
                  );
                })}
              </View>
            </View>
          );
        })}

        {/* Legenda */}
        <View style={s.legenda}>
          <View style={s.legendaItem}>
            <View style={[s.legendaDot, { backgroundColor: '#DB7619' }]} />
            <Text style={s.legendaTexto}>Concluído</Text>
          </View>
          <View style={s.legendaItem}>
            <View style={[s.legendaDot, { backgroundColor: '#FFF3E8', borderWidth: 2, borderColor: '#DB7619' }]} />
            <Text style={s.legendaTexto}>Hoje</Text>
          </View>
          <View style={s.legendaItem}>
            <View style={[s.legendaDot, { backgroundColor: '#F5F5F5', borderWidth: 1, borderColor: '#E0E0E0' }]} />
            <Text style={s.legendaTexto}>Pendente</Text>
          </View>
        </View>

        {/* Mensagem motivacional */}
        <View style={s.mensagemContainer}>
          <Text style={s.mensagem}>
            {totalConcluidos === 0 && 'Seu desafio começa agora. Você consegue! 💪'}
            {totalConcluidos > 0 && totalConcluidos < 7 && `Ótimo começo! ${7 - totalConcluidos} dias para completar a primeira semana. 🔥`}
            {totalConcluidos >= 7 && totalConcluidos < 14 && 'Primeira semana completa! Você está indo muito bem. 🚀'}
            {totalConcluidos >= 14 && totalConcluidos < 21 && `Quase lá! Só mais ${21 - totalConcluidos} dias. 🏆`}
            {totalConcluidos === 21 && 'Parabéns! Você completou o desafio de 21 dias! 🎉🏆'}
          </Text>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  scroll: { flex: 1 },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFFFFF' },

  header: { paddingHorizontal: 24, paddingTop: 20, paddingBottom: 4 },
  titulo: { fontSize: 26, fontWeight: '800', color: '#1A1A1A' },
  subtitulo: { fontSize: 14, color: '#888', marginTop: 4 },

  // Dia atual
  diaAtualContainer: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 24, paddingVertical: 24,
  },
  diaAtualEsquerda: {},
  diaAtualLabel: { fontSize: 13, color: '#888', fontWeight: '500' },
  diaAtualNumero: { fontSize: 48, fontWeight: '800', color: '#DB7619', lineHeight: 54 },
  diaAtualSubtitulo: { fontSize: 13, color: '#888' },
  diaAtualDireita: {},
  streakCard: {
    backgroundColor: '#FFF3E8', borderRadius: 16,
    padding: 16, alignItems: 'center',
    borderWidth: 1.5, borderColor: '#DB7619',
    minWidth: 80,
  },
  streakEmoji: { fontSize: 22, marginBottom: 4 },
  streakValor: { fontSize: 28, fontWeight: '800', color: '#DB7619' },
  streakLabel: { fontSize: 11, color: '#DB7619', fontWeight: '600' },

  // Barra de progresso
  progressoContainer: {
    paddingHorizontal: 24, marginBottom: 28,
  },
  progressoTopo: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  progressoTexto: { fontSize: 13, color: '#888' },
  progressoPorcentagem: { fontSize: 13, fontWeight: '700', color: '#DB7619' },
  barraFundo: { height: 8, backgroundColor: '#F0F0F0', borderRadius: 4 },
  barraPreenchida: { height: 8, backgroundColor: '#DB7619', borderRadius: 4 },

  // Semanas
  semanaContainer: {
    marginHorizontal: 24, marginBottom: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 16, borderWidth: 1, borderColor: '#F0F0F0',
    padding: 16,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04, shadowRadius: 4, elevation: 1,
  },
  semanaHeader: {
    flexDirection: 'row', alignItems: 'center', marginBottom: 14,
  },
  semanaLabel: { fontSize: 14, fontWeight: '700', color: '#888', flex: 1 },
  semanaLabelAtual: { color: '#1A1A1A' },
  semanaAtualBadge: {
    backgroundColor: '#DB7619', borderRadius: 10,
    paddingHorizontal: 8, paddingVertical: 2,
  },
  semanaAtualBadgeTexto: { color: '#FFFFFF', fontSize: 11, fontWeight: '700' },
  semanaConcluidos: { fontSize: 12, color: '#888', fontWeight: '600' },
  semanaGrid: { flexDirection: 'row', justifyContent: 'space-between' },

  // Células dos dias
  diaCell: {
    width: 36, height: 52, borderRadius: 10,
    backgroundColor: '#F5F5F5', borderWidth: 1, borderColor: '#E0E0E0',
    alignItems: 'center', justifyContent: 'center', gap: 2,
  },
  diaCellConcluido: { backgroundColor: '#DB7619', borderColor: '#DB7619' },
  diaCellHoje: { backgroundColor: '#FFF3E8', borderWidth: 2, borderColor: '#DB7619' },
  diaCellFuturo: { backgroundColor: '#FAFAFA', borderColor: '#EEEEEE' },
  diaCellNro: { fontSize: 13, fontWeight: '700', color: '#888' },
  diaCellNroConcluido: { color: '#FFFFFF' },
  diaCellNroHoje: { color: '#DB7619' },
  diaCellNroFuturo: { color: '#CCCCCC' },
  diaCellCheck: { fontSize: 11, color: '#FFFFFF', fontWeight: '800' },
  diaCellHojeTexto: { fontSize: 14, color: '#DB7619', fontWeight: '800' },

  // Legenda
  legenda: {
    flexDirection: 'row', paddingHorizontal: 24, marginBottom: 20, gap: 20,
  },
  legendaItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  legendaDot: { width: 14, height: 14, borderRadius: 7 },
  legendaTexto: { fontSize: 12, color: '#888' },

  // Mensagem
  mensagemContainer: {
    marginHorizontal: 24, backgroundColor: '#FFF3E8',
    borderRadius: 16, padding: 20,
  },
  mensagem: { fontSize: 15, color: '#DB7619', fontWeight: '600', textAlign: 'center', lineHeight: 22 },
});