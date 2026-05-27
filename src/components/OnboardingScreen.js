// capo-app/src/screens/OnboardingScreen.js
import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  Alert, ActivityIndicator, ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import client from '../api/client';

const QUESTIONS = [
  {
    question: 'Com que frequência você se exercita?',
    options: [
      { label: 'Nunca', value: 0 },
      { label: '1x por semana', value: 1 },
      { label: '3x por semana', value: 2 },
      { label: 'Todos os dias', value: 3 },
    ],
  },
  {
    question: 'Consegue fazer flexões seguidas?',
    options: [
      { label: 'Nenhuma', value: 0 },
      { label: '1 a 5', value: 1 },
      { label: '6 a 15', value: 2 },
      { label: 'Mais de 15', value: 3 },
    ],
  },
  {
    question: 'Como descreveria seu condicionamento atual?',
    options: [
      { label: 'Péssimo', value: 0 },
      { label: 'Regular', value: 1 },
      { label: 'Bom', value: 2 },
      { label: 'Excelente', value: 3 },
    ],
  },
  {
    question: 'Qual seu objetivo principal?',
    options: [
      { label: 'Perder peso', value: 0 },
      { label: 'Ganhar disposição', value: 1 },
      { label: 'Ganhar músculo', value: 2 },
      { label: 'Performance atlética', value: 3 },
    ],
  },
];

export default function OnboardingScreen({ route }) {
  const { user_id } = route.params;
  const { token } = useAuth();

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedValues, setSelectedValues] = useState([null, null, null, null]);
  const [loading, setLoading] = useState(false);

  const isLast = currentQuestion === QUESTIONS.length - 1;
  const currentValue = selectedValues[currentQuestion];
  const hasSelection = currentValue !== null;
  const progress = (currentQuestion + 1) / QUESTIONS.length;

  function handleSelect(value) {
    const updated = [...selectedValues];
    updated[currentQuestion] = value;
    setSelectedValues(updated);
  }

  async function handleNext() {
    if (!hasSelection) return;

    if (!isLast) {
      setCurrentQuestion(q => q + 1);
      return;
    }

    // Finalizar onboarding
    setLoading(true);
    try {
      await client.post('/api/onboarding/process', {
        user_id,
        scores: selectedValues,
      });

      const { completeOnboarding } = useAuth();
      await completeOnboarding();
      // AppNavigator detecta a flag e redireciona para Home automaticamente
    } catch (err) {
      const message = err.response?.data?.error || 'Erro ao processar onboarding.';
      Alert.alert('Erro', message);
    } finally {
      setLoading(false);
    }
  }

  const q = QUESTIONS[currentQuestion];

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">

        {/* Barra de progresso */}
        <View style={styles.progressHeader}>
          <Text style={styles.progressLabel}>PASSO {currentQuestion + 1} DE {QUESTIONS.length}</Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
          </View>
        </View>

        {/* Pergunta */}
        <Text style={styles.questionText}>{q.question}</Text>

        {/* Opções */}
        <View style={styles.optionsContainer}>
          {q.options.map((option) => {
            const isSelected = currentValue === option.value;
            return (
              <TouchableOpacity
                key={option.value}
                style={[styles.optionCard, isSelected && styles.optionCardSelected]}
                onPress={() => handleSelect(option.value)}
                activeOpacity={0.85}
              >
                <Text style={[styles.optionText, isSelected && styles.optionTextSelected]}>
                  {option.label}
                </Text>
                {isSelected && (
                  <Ionicons name="checkmark-circle" size={22} color="#FFFFFF" />
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Botão */}
        <TouchableOpacity
          style={[
            styles.primaryButton,
            (!hasSelection || loading) && styles.buttonDisabled,
          ]}
          onPress={handleNext}
          disabled={!hasSelection || loading}
        >
          {loading
            ? <ActivityIndicator color="#FFFFFF" />
            : <Text style={styles.primaryButtonText}>
                {isLast ? 'Finalizar' : 'Continuar'}
              </Text>
          }
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  container: { flexGrow: 1, paddingHorizontal: 24, paddingTop: 24, paddingBottom: 40 },
  progressHeader: { marginBottom: 36 },
  progressLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#888888',
    letterSpacing: 1,
    marginBottom: 10,
  },
  progressBar: {
    height: 6,
    backgroundColor: '#E5E5E5',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#DB7619',
    borderRadius: 3,
  },
  questionText: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1A1A1A',
    marginBottom: 28,
    lineHeight: 32,
  },
  optionsContainer: { gap: 12, marginBottom: 36 },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFF3E8',
    borderWidth: 1.5,
    borderColor: '#E5E5E5',
    borderRadius: 14,
    paddingHorizontal: 20,
    paddingVertical: 18,
  },
  optionCardSelected: {
    backgroundColor: '#DB7619',
    borderColor: '#DB7619',
  },
  optionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  optionTextSelected: {
    color: '#FFFFFF',
  },
  primaryButton: {
    backgroundColor: '#DB7619',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  buttonDisabled: { opacity: 0.4 },
  primaryButtonText: { color: '#FFFFFF', fontSize: 17, fontWeight: '700' },
});