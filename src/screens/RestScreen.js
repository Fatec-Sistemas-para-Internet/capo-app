// src/screens/RestScreen.js
import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, TouchableOpacity,
} from 'react-native';

export default function RestScreen({ route, navigation }) {
  const { exercises, day_number, nextIndex } = route.params;
  const proximoExercicio = exercises[nextIndex];
  const tempoDescanso = exercises[nextIndex - 1]?.rest_seconds || 20;
  const [contador, setContador] = useState(tempoDescanso);
  const intervalRef = useRef(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setContador((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          irProximo();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, []);

  function irProximo() {
    navigation.replace('WorkoutScreen', {
      exercises,
      day_number,
      currentIndex: nextIndex,
    });
  }

  function pularDescanso() {
    clearInterval(intervalRef.current);
    irProximo();
  }

  return (
    <SafeAreaView style={s.safe}>
      <View style={s.container}>

        <Text style={s.titulo}>Descanso</Text>

        <View style={s.contadorContainer}>
          <Text style={s.contador}>{contador}</Text>
          <Text style={s.contadorLabel}>segundos</Text>
        </View>

        <View style={s.proximoContainer}>
          <Text style={s.proximoLabel}>PRÓXIMO EXERCÍCIO</Text>
          <Text style={s.proximoNome}>{proximoExercicio.name}</Text>
          <Text style={s.proximoDetalhe}>{proximoExercicio.muscle_group} · {proximoExercicio.duration_seconds}s</Text>
        </View>

        <TouchableOpacity style={s.botaoPular} onPress={pularDescanso}>
          <Text style={s.botaoPularTexto}>Pular descanso →</Text>
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#1A1A1A' },
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 32 },
  titulo: { fontSize: 18, fontWeight: '700', color: '#888', marginBottom: 32, letterSpacing: 1, textTransform: 'uppercase' },
  contadorContainer: { alignItems: 'center', marginBottom: 48 },
  contador: { fontSize: 96, fontWeight: '800', color: '#DB7619', fontVariant: ['tabular-nums'] },
  contadorLabel: { fontSize: 14, color: '#888', marginTop: -8 },
  proximoContainer: {
    backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 20,
    padding: 24, width: '100%', alignItems: 'center', marginBottom: 32,
  },
  proximoLabel: { fontSize: 11, color: '#888', fontWeight: '700', letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 10 },
  proximoNome: { fontSize: 22, fontWeight: '800', color: '#FFFFFF', marginBottom: 6, textAlign: 'center' },
  proximoDetalhe: { fontSize: 13, color: '#888' },
  botaoPular: {
    borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.15)',
    borderRadius: 12, paddingVertical: 14, paddingHorizontal: 40,
  },
  botaoPularTexto: { color: '#FFFFFF', fontSize: 15, fontWeight: '600' },
});