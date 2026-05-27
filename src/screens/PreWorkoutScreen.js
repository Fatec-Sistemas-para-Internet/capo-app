// src/screens/PreWorkoutScreen.js
import React from 'react';
import {
  View, Text, StyleSheet, SafeAreaView,
  ScrollView, TouchableOpacity,
} from 'react-native';

const NIVEL_LABEL = { 1: 'Iniciante', 2: 'Intermediário', 3: 'Avançado' };

export default function PreWorkoutScreen({ route, navigation }) {
  const { exercises, day_number, level_id } = route.params;

  function iniciarTreino() {
    navigation.navigate('WarmupScreen', { exercises, day_number });
  }

  return (
    <SafeAreaView style={s.safe}>
      <ScrollView contentContainerStyle={s.container}>

        {/* Cabeçalho */}
        <TouchableOpacity onPress={() => navigation.goBack()} style={s.voltar}>
          <Text style={s.voltarTexto}>← Voltar</Text>
        </TouchableOpacity>

        <Text style={s.titulo}>Circuito — Dia {day_number}</Text>
        <Text style={s.nivel}>{NIVEL_LABEL[level_id] || 'Iniciante'}</Text>

        {/* Lista de exercícios */}
        <View style={s.lista}>
          {exercises.map((ex, index) => (
            <View key={ex.id} style={s.itemExercicio}>
              <View style={s.itemNumero}>
                <Text style={s.itemNumeroTexto}>{index + 1}</Text>
              </View>
              <View style={s.itemInfo}>
                <Text style={s.itemNome}>{ex.name}</Text>
                <Text style={s.itemDetalhe}>{ex.muscle_group} · {ex.duration_seconds}s</Text>
              </View>
              <Text style={s.itemTempo}>{ex.duration_seconds}s</Text>
            </View>
          ))}
        </View>

        {/* Resumo */}
        <View style={s.resumo}>
          <View style={s.resumoItem}>
            <Text style={s.resumoValor}>{exercises.length}</Text>
            <Text style={s.resumoLabel}>exercícios</Text>
          </View>
          <View style={s.resumoDivisor} />
          <View style={s.resumoItem}>
            <Text style={s.resumoValor}>
              {exercises.reduce((acc, ex) => acc + ex.duration_seconds + ex.rest_seconds, 0)}s
            </Text>
            <Text style={s.resumoLabel}>tempo total</Text>
          </View>
          <View style={s.resumoDivisor} />
          <View style={s.resumoItem}>
            <Text style={s.resumoValor}>{NIVEL_LABEL[level_id]?.[0] || 'I'}</Text>
            <Text style={s.resumoLabel}>nível</Text>
          </View>
        </View>

        {/* Botão dificuldade */}
        <TouchableOpacity
          style={s.botaoSecundario}
          onPress={() => navigation.navigate('ProfileScreen', { scrollToLevel: true })}
        >
          <Text style={s.botaoSecundarioTexto}>Quer aumentar a dificuldade? →</Text>
        </TouchableOpacity>

        {/* Botão iniciar */}
        <TouchableOpacity style={s.botaoPrimario} onPress={iniciarTreino}>
          <Text style={s.botaoPrimarioTexto}>Iniciar Treino</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  container: { padding: 24, paddingBottom: 40 },
  voltar: { marginBottom: 20 },
  voltarTexto: { color: '#DB7619', fontSize: 15, fontWeight: '600' },
  titulo: { fontSize: 28, fontWeight: '800', color: '#1A1A1A', marginBottom: 6 },
  nivel: {
    fontSize: 13, fontWeight: '600', color: '#DB7619',
    backgroundColor: '#FFF3E8', alignSelf: 'flex-start',
    paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20, marginBottom: 28,
  },
  lista: {
    borderRadius: 16, borderWidth: 1, borderColor: '#E5E5E5',
    overflow: 'hidden', marginBottom: 24,
  },
  itemExercicio: {
    flexDirection: 'row', alignItems: 'center',
    padding: 16, borderBottomWidth: 1, borderBottomColor: '#F0F0F0',
    backgroundColor: '#FFFFFF',
  },
  itemNumero: {
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: '#FFF3E8', justifyContent: 'center', alignItems: 'center',
    marginRight: 14,
  },
  itemNumeroTexto: { color: '#DB7619', fontWeight: '800', fontSize: 14 },
  itemInfo: { flex: 1 },
  itemNome: { fontSize: 15, fontWeight: '700', color: '#1A1A1A', marginBottom: 2 },
  itemDetalhe: { fontSize: 12, color: '#888' },
  itemTempo: { fontSize: 14, fontWeight: '700', color: '#DB7619' },
  resumo: {
    flexDirection: 'row', backgroundColor: '#FAFAFA',
    borderRadius: 16, padding: 20, marginBottom: 20,
    borderWidth: 1, borderColor: '#E5E5E5',
  },
  resumoItem: { flex: 1, alignItems: 'center' },
  resumoValor: { fontSize: 20, fontWeight: '800', color: '#1A1A1A', marginBottom: 4 },
  resumoLabel: { fontSize: 11, color: '#888', textTransform: 'uppercase', letterSpacing: 0.5 },
  resumoDivisor: { width: 1, backgroundColor: '#E5E5E5', marginHorizontal: 8 },
  botaoSecundario: {
    borderWidth: 1.5, borderColor: '#DB7619', borderRadius: 12,
    paddingVertical: 14, alignItems: 'center', marginBottom: 12,
  },
  botaoSecundarioTexto: { color: '#DB7619', fontSize: 14, fontWeight: '600' },
  botaoPrimario: {
    backgroundColor: '#DB7619', borderRadius: 12,
    paddingVertical: 16, alignItems: 'center',
  },
  botaoPrimarioTexto: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
});