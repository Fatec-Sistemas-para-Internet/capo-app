// src/screens/OnboardingScreen.js
import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  SafeAreaView, ScrollView,
} from 'react-native';

const PERGUNTAS = [
  {
    titulo: 'Com que frequência você se exercita?',
    opcoes: [
      { label: 'Nunca', valor: 0 },
      { label: '1x por semana', valor: 1 },
      { label: '3x por semana', valor: 2 },
      { label: 'Todos os dias', valor: 3 },
    ],
  },
  {
    titulo: 'Consegue fazer flexões seguidas?',
    opcoes: [
      { label: 'Nenhuma', valor: 0 },
      { label: '1 a 5', valor: 1 },
      { label: '6 a 15', valor: 2 },
      { label: 'Mais de 15', valor: 3 },
    ],
  },
  {
    titulo: 'Como descreveria seu condicionamento atual?',
    opcoes: [
      { label: 'Péssimo', valor: 0 },
      { label: 'Regular', valor: 1 },
      { label: 'Bom', valor: 2 },
      { label: 'Excelente', valor: 3 },
    ],
  },
  {
    titulo: 'Qual seu objetivo principal?',
    opcoes: [
      { label: 'Perder peso', valor: 0 },
      { label: 'Ganhar disposição', valor: 1 },
      { label: 'Ganhar músculo', valor: 2 },
      { label: 'Performance atlética', valor: 3 },
    ],
  },
];

export default function OnboardingScreen({ navigation }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedValues, setSelectedValues] = useState([null, null, null, null]);

  const pergunta = PERGUNTAS[currentQuestion];
  const selecionado = selectedValues[currentQuestion];
  const isUltima = currentQuestion === PERGUNTAS.length - 1;

  function selecionarOpcao(valor) {
    const novos = [...selectedValues];
    novos[currentQuestion] = valor;
    setSelectedValues(novos);
  }

  function handleContinuar() {
    if (selecionado === null) return;

    if (!isUltima) {
      setCurrentQuestion(currentQuestion + 1);
      return;
    }

    // Última pergunta — passar scores para o RegisterScreen
    navigation.navigate('RegisterScreen', { scores: selectedValues });
  }

  function handleVoltar() {
    if (currentQuestion === 0) {
      navigation.goBack();
    } else {
      setCurrentQuestion(currentQuestion - 1);
    }
  }

  const progresso = ((currentQuestion + 1) / PERGUNTAS.length) * 100;

  return (
    <SafeAreaView style={s.safe}>
      <ScrollView contentContainerStyle={s.container} keyboardShouldPersistTaps="handled">

        <TouchableOpacity onPress={handleVoltar} style={s.voltar}>
          <Text style={s.voltarTexto}>← Voltar</Text>
        </TouchableOpacity>

        <Text style={s.passo}>PASSO {currentQuestion + 1} DE 4</Text>
        <View style={s.barraFundo}>
          <View style={[s.barraPreenchida, { width: `${progresso}%` }]} />
        </View>

        <Text style={s.titulo}>{pergunta.titulo}</Text>

        {pergunta.opcoes.map((opcao) => {
          const ativo = selecionado === opcao.valor;
          return (
            <TouchableOpacity
              key={opcao.valor}
              style={[s.card, ativo && s.cardAtivo]}
              onPress={() => selecionarOpcao(opcao.valor)}
            >
              <Text style={[s.cardTexto, ativo && s.cardTextoAtivo]}>{opcao.label}</Text>
              {ativo && <Text style={s.check}>✓</Text>}
            </TouchableOpacity>
          );
        })}

        <TouchableOpacity
          style={[s.botao, selecionado === null && s.botaoDesabilitado]}
          onPress={handleContinuar}
          disabled={selecionado === null}
        >
          <Text style={s.botaoTexto}>{isUltima ? 'Criar minha conta' : 'Continuar'}</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  container: { flexGrow: 1, padding: 24 },
  voltar: { marginBottom: 20 },
  voltarTexto: { color: '#DB7619', fontSize: 15, fontWeight: '600' },
  passo: { fontSize: 12, fontWeight: '700', color: '#888', letterSpacing: 1, marginBottom: 8 },
  barraFundo: { height: 4, backgroundColor: '#E5E5E5', borderRadius: 2, marginBottom: 36 },
  barraPreenchida: { height: 4, backgroundColor: '#DB7619', borderRadius: 2 },
  titulo: { fontSize: 22, fontWeight: '800', color: '#1A1A1A', marginBottom: 28, lineHeight: 30 },
  card: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    borderWidth: 1, borderColor: '#E5E5E5', borderRadius: 12,
    paddingHorizontal: 20, paddingVertical: 18,
    backgroundColor: '#FFF3E8', marginBottom: 12,
  },
  cardAtivo: { backgroundColor: '#DB7619', borderColor: '#DB7619' },
  cardTexto: { fontSize: 15, color: '#1A1A1A', fontWeight: '500' },
  cardTextoAtivo: { color: '#FFFFFF', fontWeight: '700' },
  check: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
  botao: {
    backgroundColor: '#DB7619', borderRadius: 12,
    paddingVertical: 16, alignItems: 'center', marginTop: 24,
  },
  botaoDesabilitado: { opacity: 0.4 },
  botaoTexto: { color: '#FFF', fontSize: 16, fontWeight: '700' },
});