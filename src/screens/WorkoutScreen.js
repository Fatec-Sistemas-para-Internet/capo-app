// src/screens/WorkoutScreen.js
import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, TouchableOpacity,
} from 'react-native';
import ExerciseVideo from '../components/ExerciseVideo';

function formatarTempo(segundos) {
  const m = Math.floor(segundos / 60).toString().padStart(2, '0');
  const s = (segundos % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

export default function WorkoutScreen({ route, navigation }) {
  const { exercises, day_number, currentIndex } = route.params;
  const exercicio = exercises[currentIndex];
  const [tempo, setTempo] = useState(exercicio.duration_seconds);
  const intervalRef = useRef(null);

  useEffect(() => {
    // Resetar cronômetro ao trocar de exercício
    setTempo(exercicio.duration_seconds);
  }, [currentIndex]);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setTempo((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          avancar();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [currentIndex]);

  function avancar() {
    const nextIndex = currentIndex + 1;
    if (nextIndex >= exercises.length) {
      // Último exercício — ir para conclusão
      navigation.replace('WorkoutCompleteScreen', { day_number });
    } else {
      // Ainda tem exercícios — ir para descanso
      navigation.replace('RestScreen', {
        exercises,
        day_number,
        nextIndex,
      });
    }
  }

  function pular() {
    clearInterval(intervalRef.current);
    avancar();
  }

  const progresso = currentIndex + 1;
  const total = exercises.length;

  return (
    <SafeAreaView style={s.safe}>
      <View style={s.container}>

        {/* Progresso */}
        <View style={s.progressoContainer}>
          <Text style={s.progressoTexto}>{progresso}/{total}</Text>
          <View style={s.barraFundo}>
            <View style={[s.barraPreenchida, { width: `${(progresso / total) * 100}%` }]} />
          </View>
        </View>

        {/* Info do exercício */}
        <Text style={s.grupoMuscular}>{exercicio.muscle_group}</Text>
        <Text style={s.nomeExercicio}>{exercicio.name}</Text>

        {/* Vídeo */}
        <View style={s.videoContainer}>
          <ExerciseVideo videoUrl={exercicio.video_url} size={280} />
        </View>

        {/* Cronômetro */}
        <Text style={s.cronometro}>{formatarTempo(tempo)}</Text>

        {/* Botão pular */}
        <TouchableOpacity style={s.botaoPular} onPress={pular}>
          <Text style={s.botaoPularTexto}>
            {currentIndex + 1 >= exercises.length ? 'Finalizar' : 'Pular →'}
          </Text>
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#1A1A1A' },
  container: { flex: 1, alignItems: 'center', paddingHorizontal: 24, paddingTop: 16 },
  progressoContainer: { width: '100%', marginBottom: 24 },
  progressoTexto: { color: '#888', fontSize: 13, fontWeight: '600', marginBottom: 8, textAlign: 'right' },
  barraFundo: { height: 4, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 2 },
  barraPreenchida: { height: 4, backgroundColor: '#DB7619', borderRadius: 2 },
  grupoMuscular: {
    fontSize: 12, color: '#888', fontWeight: '600',
    textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8,
  },
  nomeExercicio: {
    fontSize: 26, fontWeight: '800', color: '#FFFFFF',
    textAlign: 'center', marginBottom: 24,
  },
  videoContainer: {
    borderRadius: 20, overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.05)',
    marginBottom: 32,
  },
  cronometro: {
    fontSize: 72, fontWeight: '800', color: '#DB7619',
    fontVariant: ['tabular-nums'], marginBottom: 32,
  },
  botaoPular: {
    borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.2)',
    borderRadius: 12, paddingVertical: 14, paddingHorizontal: 40,
  },
  botaoPularTexto: { color: '#FFFFFF', fontSize: 15, fontWeight: '600' },
});