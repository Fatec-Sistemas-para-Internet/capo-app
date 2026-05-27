// src/screens/HomeScreen.js
import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  ActivityIndicator, Alert, FlatList, RefreshControl,
  ImageBackground, Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';
import api from '../api/client';

const { height } = Dimensions.get('window');

const IMAGENS_DIA = [
  'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800', // dia 1
  'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800', // dia 2
  'https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=800', // dia 3
  'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=800', // dia 4
  'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800', // dia 5
  'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=800', // dia 6
  'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=800', // dia 7
  'https://images.unsplash.com/photo-1544033527-b192daee1f5b?w=800', // dia 8
  'https://images.unsplash.com/photo-1558611848-73f7eb4001a1?w=800', // dia 9
  'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800', // dia 10
  'https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=800', // dia 11
  'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=800', // dia 12
  'https://images.unsplash.com/photo-1577221084712-45b0445d2b00?w=800', // dia 13
  'https://images.unsplash.com/photo-1590487988256-9ed24133863e?w=800', // dia 14
  'https://images.unsplash.com/photo-1597452485669-2c7bb5fef90d?w=800', // dia 15
  'https://images.unsplash.com/photo-1600881333168-2ef49b341f30?w=800', // dia 16
  'https://images.unsplash.com/photo-1604480132736-44c188fe4d20?w=800', // dia 17
  'https://images.unsplash.com/photo-1607962837359-5e7e89f86776?w=800', // dia 18
  'https://images.unsplash.com/photo-1616803689943-5601631c7fec?w=800', // dia 19
  'https://images.unsplash.com/photo-1623874514711-0f321325f318?w=800', // dia 20
  'https://images.unsplash.com/photo-1627483262268-9c2b5b2834b5?w=800', // dia 21
];

export default function HomeScreen({ navigation }) {
  const { userId, userName } = useAuth();
  const [dailyWorkout, setDailyWorkout] = useState(null);
  const [allWorkouts, setAllWorkouts] = useState([]);
  const [streakDays, setStreakDays] = useState(0);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const carregarDados = useCallback(async (isRefresh = false) => {
    if (!isRefresh) setLoading(true);
    try {
      const [dailyRes, allRes, profileRes] = await Promise.all([
        api.get(`/api/workout/daily/${userId}`),
        api.get(`/api/workout/all/${userId}`),
        api.get(`/api/profile/${userId}`),
      ]);
      setDailyWorkout(dailyRes.data);
      setAllWorkouts(allRes.data.workouts);
      setStreakDays(profileRes.data.streak_days);
    } catch (err) {
      Alert.alert('Erro', 'Não foi possível carregar os treinos.');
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

  function iniciarTreino(workout) {
    navigation.navigate('PreWorkoutScreen', {
      exercises: workout.exercises || dailyWorkout.exercises,
      day_number: workout.day_number,
      level_id: workout.level_id || dailyWorkout.level_id,
    });
  }

  async function carregarEIniciarDia(dayNumber) {
    try {
      const res = await api.get(`/api/workout/daily/${userId}?day=${dayNumber}`);
      iniciarTreino({ ...res.data, day_number: dayNumber });
    } catch {
      // fallback: usar dados já carregados
      const workout = allWorkouts.find(w => w.day_number === dayNumber);
      if (workout) {
        iniciarTreino({ ...dailyWorkout, day_number: dayNumber });
      }
    }
  }

  if (loading) {
    return (
      <View style={s.loadingContainer}>
        <ActivityIndicator size="large" color="#DB7619" />
      </View>
    );
  }

  const inicialNome = userName ? userName.charAt(0).toUpperCase() : '?';
  const imagemDia = dailyWorkout ? IMAGENS_DIA[(dailyWorkout.day_number - 1) % 21] : IMAGENS_DIA[0];

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <ScrollView
        style={s.scroll}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#DB7619" />}
        showsVerticalScrollIndicator={false}
      >
        {/* Card principal do treino do dia */}
        {dailyWorkout && (
          <ImageBackground
            source={{ uri: imagemDia }}
            style={s.cardPrincipal}
            imageStyle={s.cardPrincipalImagem}
          >
            {/* Overlay escuro */}
            <View style={s.overlay} />

            {/* Header sobre a imagem */}
            <View style={s.cardHeader}>
              <View>
                <Text style={s.saudacao}>Olá, {userName}! 👋</Text>
                <View style={s.streakBadge}>
                  <Text style={s.streakTexto}>🔥 {streakDays} {streakDays === 1 ? 'dia' : 'dias'}</Text>
                </View>
              </View>
              <TouchableOpacity
                style={s.avatar}
                onPress={() => navigation.navigate('ProfileScreen')}
              >
                <Text style={s.avatarLetra}>{inicialNome}</Text>
              </TouchableOpacity>
            </View>

            {/* Conteúdo central */}
            <View style={s.cardCorpo}>
              <Text style={s.cardDiaLabel}>HOJE</Text>
              <Text style={s.cardDiaNro}>Dia {dailyWorkout.day_number}</Text>
              <Text style={s.cardDiaSubtitulo}>de 21</Text>

              <View style={s.cardExercicios}>
                {dailyWorkout.exercises.map((ex) => (
                  <View key={ex.id} style={s.cardExercicioItem}>
                    <View style={s.cardExercicioDot} />
                    <Text style={s.cardExercicioNome}>{ex.name}</Text>
                    <Text style={s.cardExercicioTempo}>{ex.duration_seconds}s</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Botão iniciar */}
            <TouchableOpacity
              style={s.botaoIniciar}
              onPress={() => iniciarTreino(dailyWorkout)}
              activeOpacity={0.85}
            >
              <Text style={s.botaoIniciarTexto}>▶  Iniciar treino</Text>
            </TouchableOpacity>
          </ImageBackground>
        )}

        {/* Seção todos os treinos */}
        <View style={s.secaoTreinos}>
          <Text style={s.secaoTitulo}>Todos os treinos</Text>
          <FlatList
            data={allWorkouts}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => String(item.day_number)}
            contentContainerStyle={s.listaHorizontal}
            renderItem={({ item }) => {
              const isHoje = dailyWorkout && item.day_number === dailyWorkout.day_number;
              const imagem = IMAGENS_DIA[(item.day_number - 1) % 21];
              return (
                <TouchableOpacity
                  style={s.diaCard}
                  activeOpacity={0.8}
                  onPress={() => carregarEIniciarDia(item.day_number)}
                >
                  <ImageBackground
                    source={{ uri: imagem }}
                    style={s.diaCardImagem}
                    imageStyle={{ borderRadius: 14 }}
                  >
                    <View style={[s.diaCardOverlay, isHoje && s.diaCardOverlayHoje]} />
                    <View style={s.diaCardConteudo}>
                      <Text style={s.diaCardNro}>Dia {item.day_number}</Text>
                      <Text style={s.diaCardGrupos} numberOfLines={2}>
                        {item.muscle_groups?.join(', ') || '—'}
                      </Text>
                      {item.completed && (
                        <View style={s.diaCardCheck}>
                          <Text style={s.diaCardCheckTexto}>✓</Text>
                        </View>
                      )}
                      {isHoje && !item.completed && (
                        <View style={s.diaCardHojeBadge}>
                          <Text style={s.diaCardHojeTexto}>hoje</Text>
                        </View>
                      )}
                    </View>
                  </ImageBackground>
                </TouchableOpacity>
              );
            }}
          />
        </View>

        <View style={{ height: 16 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#111111' },
  scroll: { flex: 1 },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#111111' },

  // Card principal
  cardPrincipal: {
    height: height * 0.72,
    justifyContent: 'space-between',
    padding: 24,
    paddingBottom: 28,
  },
  cardPrincipalImagem: { opacity: 0.9 },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.55)',
  },

  // Header
  cardHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start',
    paddingTop: 8,
  },
  saudacao: { fontSize: 18, fontWeight: '700', color: '#FFFFFF' },
  streakBadge: {
    marginTop: 6, backgroundColor: 'rgba(219,118,25,0.85)', borderRadius: 20,
    paddingHorizontal: 10, paddingVertical: 4, alignSelf: 'flex-start',
  },
  streakTexto: { fontSize: 12, fontWeight: '700', color: '#FFFFFF' },
  avatar: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: '#DB7619', justifyContent: 'center', alignItems: 'center',
    borderWidth: 2, borderColor: 'rgba(255,255,255,0.3)',
  },
  avatarLetra: { color: '#FFFFFF', fontSize: 18, fontWeight: '800' },

  // Corpo central
  cardCorpo: { flex: 1, justifyContent: 'center' },
  cardDiaLabel: {
    fontSize: 12, color: '#DB7619', fontWeight: '800',
    letterSpacing: 2, marginBottom: 4,
  },
  cardDiaNro: { fontSize: 64, fontWeight: '800', color: '#FFFFFF', lineHeight: 68 },
  cardDiaSubtitulo: { fontSize: 16, color: 'rgba(255,255,255,0.6)', marginBottom: 28 },
  cardExercicios: { gap: 8 },
  cardExercicioItem: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
  },
  cardExercicioDot: {
    width: 6, height: 6, borderRadius: 3, backgroundColor: '#DB7619',
  },
  cardExercicioNome: { flex: 1, fontSize: 14, color: 'rgba(255,255,255,0.9)', fontWeight: '500' },
  cardExercicioTempo: { fontSize: 13, color: '#DB7619', fontWeight: '700' },

  // Botão iniciar
  botaoIniciar: {
    backgroundColor: '#DB7619', borderRadius: 14,
    paddingVertical: 18, alignItems: 'center',
  },
  botaoIniciarTexto: { color: '#FFFFFF', fontSize: 17, fontWeight: '800', letterSpacing: 0.5 },

  // Seção todos os treinos
  secaoTreinos: { backgroundColor: '#111111', paddingTop: 24 },
  secaoTitulo: {
    fontSize: 18, fontWeight: '800', color: '#FFFFFF',
    paddingHorizontal: 24, marginBottom: 16,
  },
  listaHorizontal: { paddingHorizontal: 24, paddingBottom: 8, gap: 12 },
  diaCard: { width: 130, height: 160, borderRadius: 14 },
  diaCardImagem: { width: 130, height: 160, justifyContent: 'flex-end' },
  diaCardOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 14,
  },
  diaCardOverlayHoje: { backgroundColor: 'rgba(219,118,25,0.4)' },
  diaCardConteudo: { padding: 12 },
  diaCardNro: { fontSize: 14, fontWeight: '800', color: '#FFFFFF', marginBottom: 4 },
  diaCardGrupos: { fontSize: 10, color: 'rgba(255,255,255,0.7)', lineHeight: 14, marginBottom: 8 },
  diaCardCheck: {
    backgroundColor: '#DB7619', borderRadius: 10,
    paddingHorizontal: 8, paddingVertical: 2, alignSelf: 'flex-start',
  },
  diaCardCheckTexto: { color: '#FFFFFF', fontSize: 11, fontWeight: '800' },
  diaCardHojeBadge: {
    backgroundColor: '#DB7619', borderRadius: 10,
    paddingHorizontal: 8, paddingVertical: 2, alignSelf: 'flex-start',
  },
  diaCardHojeTexto: { color: '#FFFFFF', fontSize: 11, fontWeight: '800' },
});