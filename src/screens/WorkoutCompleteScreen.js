// src/screens/WorkoutCompleteScreen.js
import React, { useEffect, useState, useRef } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView,
  TouchableOpacity, ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import api from '../api/client';

export default function WorkoutCompleteScreen({ route, navigation }) {
  const { day_number } = route.params;
  const { userId } = useAuth();
  const [loading, setLoading] = useState(true);
  const [novoStreak, setNovoStreak] = useState(null);
  const chamouRef = useRef(false);

  useEffect(() => {
    if (chamouRef.current) return;
    chamouRef.current = true;
    registrarConclusao();
  }, []);

  async function registrarConclusao() {
    try {
      const res = await api.post('/api/workout/complete', {
        user_id: userId,
        day_number,
      });
      setNovoStreak(res.data.streak_days);
    } catch (err) {
      console.log('Erro ao registrar conclusão:', err.message);
    } finally {
      setLoading(false);
    }
  }

  function voltarHome() {
    navigation.reset({
      index: 0,
      routes: [{ name: 'MainTabs' }],
    });
  }

  function verProgresso() {
    navigation.reset({
      index: 0,
      routes: [
        {
          name: 'MainTabs',
          state: {
            routes: [
              { name: 'Home' },
              { name: 'ProgressScreen' },
            ],
            index: 1,
          },
        },
      ],
    });
  }

  return (
    <SafeAreaView style={s.safe}>
      <View style={s.container}>
        {loading ? (
          <ActivityIndicator size="large" color="#DB7619" />
        ) : (
          <>
            {/* Ícone */}
            <Ionicons name="checkmark-circle-outline" size={100} color="#DB7619" />

            <Text style={s.titulo}>Treino concluído!</Text>
            <Text style={s.subtitulo}>Te vejo amanhã.</Text>

            {/* Streak */}
            {novoStreak !== null && (
              <View style={s.streakContainer}>
                <Text style={s.streakEmoji}>🔥</Text>
                <Text style={s.streakTexto}>
                  Sequência atual: {novoStreak} {novoStreak === 1 ? 'dia' : 'dias'}
                </Text>
              </View>
            )}

            {/* Mensagem do dia */}
            <View style={s.mensagemContainer}>
              <Text style={s.mensagem}>
                {day_number === 21
                  ? 'Parabéns! Você completou o desafio de 21 dias! 🎉'
                  : `Continue assim! Faltam ${21 - day_number} dias para completar o desafio.`}
              </Text>
            </View>

            {/* Botão primário */}
            <TouchableOpacity style={s.botaoPrimario} onPress={voltarHome}>
              <Text style={s.botaoPrimarioTexto}>Voltar para Home</Text>
            </TouchableOpacity>

            {/* Botão secundário */}
            <TouchableOpacity style={s.botaoSecundario} onPress={verProgresso}>
              <Text style={s.botaoSecundarioTexto}>Ver Progresso</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#1A1A1A' },
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 32 },
  titulo: { fontSize: 32, fontWeight: '800', color: '#FFFFFF', marginTop: 20, marginBottom: 8 },
  subtitulo: { fontSize: 16, color: '#888', marginBottom: 32 },
  streakContainer: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: 'rgba(219,118,25,0.15)', borderRadius: 20,
    paddingHorizontal: 20, paddingVertical: 12, marginBottom: 24,
    borderWidth: 1, borderColor: 'rgba(219,118,25,0.3)',
  },
  streakEmoji: { fontSize: 24, marginRight: 10 },
  streakTexto: { fontSize: 18, fontWeight: '800', color: '#DB7619' },
  mensagemContainer: {
    backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 16,
    padding: 20, width: '100%', marginBottom: 40,
  },
  mensagem: { fontSize: 15, color: '#CCCCCC', textAlign: 'center', lineHeight: 22 },
  botaoPrimario: {
    backgroundColor: '#DB7619', borderRadius: 12,
    paddingVertical: 16, paddingHorizontal: 48,
    width: '100%', alignItems: 'center', marginBottom: 12,
  },
  botaoPrimarioTexto: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  botaoSecundario: {
    paddingVertical: 14, width: '100%', alignItems: 'center',
  },
  botaoSecundarioTexto: { color: '#DB7619', fontSize: 15, fontWeight: '600' },
});