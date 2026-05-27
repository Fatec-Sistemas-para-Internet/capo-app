// src/screens/WarmupScreen.js
import React from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function WarmupScreen({ route, navigation }) {
  const { exercises, day_number } = route.params;

  function iniciarTreino() {
    navigation.replace('WorkoutScreen', {
      exercises,
      day_number,
      currentIndex: 0,
    });
  }

  return (
    <SafeAreaView style={s.safe}>
      <View style={s.container}>

        {/* Topo */}
        <View style={s.topo}>
          <Text style={s.prepare}>Prepare-se!</Text>
          <Text style={s.icon}>🏃</Text>
          <Text style={s.subtitulo}>Você vai realizar {exercises.length} exercícios</Text>
        </View>

        {/* Lista de exercícios */}
        <ScrollView style={s.lista} contentContainerStyle={s.listaConteudo} showsVerticalScrollIndicator={false}>
          {exercises.map((ex, index) => (
            <View key={ex.id} style={s.item}>
              <View style={s.itemNumero}>
                <Text style={s.itemNumeroTexto}>{index + 1}</Text>
              </View>
              <View style={s.itemInfo}>
                <Text style={s.itemNome}>{ex.name}</Text>
                <Text style={s.itemDetalhe}>{ex.muscle_group} · {ex.duration_seconds}s</Text>
              </View>
              <View style={s.itemTempoBadge}>
                <Text style={s.itemTempoTexto}>{ex.duration_seconds}s</Text>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Botão */}
        <TouchableOpacity style={s.botao} onPress={iniciarTreino}>
          <Text style={s.botaoTexto}>Treinar</Text>
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#1A1A1A' },
  container: { flex: 1, paddingHorizontal: 24, paddingTop: 16, paddingBottom: 24 },

  // Topo
  topo: { alignItems: 'center', marginBottom: 32 },
  prepare: {
    fontSize: 28, fontWeight: '800', color: '#FFFFFF',
    marginBottom: 12, letterSpacing: 0.5,
  },
  icon: { fontSize: 56, marginBottom: 12 },
  subtitulo: { fontSize: 14, color: '#888' },

  // Lista
  lista: { flex: 1, marginBottom: 24 },
  listaConteudo: { gap: 10 },
  item: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.07)',
    borderRadius: 14, padding: 16,
  },
  itemNumero: {
    width: 34, height: 34, borderRadius: 17,
    backgroundColor: '#DB7619',
    justifyContent: 'center', alignItems: 'center',
    marginRight: 14,
  },
  itemNumeroTexto: { color: '#FFFFFF', fontWeight: '800', fontSize: 14 },
  itemInfo: { flex: 1 },
  itemNome: { fontSize: 15, fontWeight: '700', color: '#FFFFFF', marginBottom: 3 },
  itemDetalhe: { fontSize: 12, color: '#888' },
  itemTempoBadge: {
    backgroundColor: 'rgba(219,118,25,0.2)',
    borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4,
    borderWidth: 1, borderColor: 'rgba(219,118,25,0.4)',
  },
  itemTempoTexto: { color: '#DB7619', fontSize: 13, fontWeight: '700' },

  // Botão
  botao: {
    backgroundColor: '#DB7619', borderRadius: 14,
    paddingVertical: 18, alignItems: 'center',
  },
  botaoTexto: { color: '#FFFFFF', fontSize: 18, fontWeight: '800', letterSpacing: 0.5 },
});