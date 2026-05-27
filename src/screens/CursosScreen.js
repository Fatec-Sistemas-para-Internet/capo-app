// src/screens/CursosScreen.js
import React from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, ImageBackground,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const BANNER_CURSO = 'https://res.cloudinary.com/djnqd3fkb/image/upload/q_auto/f_auto/v1779760462/Captura_de_tela_2026-05-25_225147_hb2aaz.png';

export default function CursosScreen({ navigation }) {
  return (
    <SafeAreaView style={s.safe}>
      <ScrollView style={s.scroll} showsVerticalScrollIndicator={false}>

        <View style={s.header}>
          <Text style={s.titulo}>Cursos</Text>
          <Text style={s.subtitulo}>Expanda seu treino</Text>
        </View>

        {/* Card Desafio 21 dias */}
        <TouchableOpacity
          style={s.cardDesafio}
          onPress={() => navigation.navigate('ProgressScreen')}
          activeOpacity={0.85}
        >
          <View style={s.cardDesafioIcone}>
            <Text style={s.cardDesafioIconeTexto}>🏆</Text>
          </View>
          <View style={s.cardDesafioInfo}>
            <Text style={s.cardDesafioTitulo}>Desafio 21 dias</Text>
            <Text style={s.cardDesafioSubtitulo}>Acompanhe seu progresso</Text>
          </View>
          <Text style={s.cardDesafioSeta}>→</Text>
        </TouchableOpacity>

        {/* Card Formação Power Capoeira */}
        <Text style={s.secaoTitulo}>Formações</Text>
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => navigation.navigate('FormacaoScreen')}
        >
          <ImageBackground
            source={{ uri: BANNER_CURSO }}
            style={s.cardFormacao}
            imageStyle={{ borderRadius: 20 }}
          >
            <View style={s.cardFormacaoOverlay} />
            <View style={s.cardFormacaoConteudo}>
              <View style={s.cardFormacaoBadge}>
                <Text style={s.cardFormacaoBadgeTexto}>EXTERNO</Text>
              </View>
              <Text style={s.cardFormacaoTitulo}>Formação{'\n'}Power Capoeira®</Text>
              <Text style={s.cardFormacaoInstrutor}>Michelle Carneiro</Text>
              <View style={s.cardFormacaoRodape}>
                <View style={s.cardFormacaoPreco}>
                  <Text style={s.cardFormacaoPrecoLabel}>a partir de</Text>
                  <Text style={s.cardFormacaoPrecoValor}>R$ 100/mês</Text>
                </View>
                <View style={s.cardFormacaoBotao}>
                  <Text style={s.cardFormacaoBotaoTexto}>Ver curso →</Text>
                </View>
              </View>
            </View>
          </ImageBackground>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  scroll: { flex: 1 },
  header: { paddingHorizontal: 24, paddingTop: 20, paddingBottom: 20 },
  titulo: { fontSize: 26, fontWeight: '800', color: '#1A1A1A' },
  subtitulo: { fontSize: 14, color: '#888', marginTop: 4 },

  // Card desafio
  cardDesafio: {
    flexDirection: 'row', alignItems: 'center',
    marginHorizontal: 24, marginBottom: 32,
    padding: 20, borderRadius: 16,
    backgroundColor: '#FFF3E8',
    borderWidth: 1.5, borderColor: '#DB7619',
  },
  cardDesafioIcone: {
    width: 48, height: 48, borderRadius: 24,
    backgroundColor: '#DB7619', justifyContent: 'center', alignItems: 'center',
    marginRight: 16,
  },
  cardDesafioIconeTexto: { fontSize: 22 },
  cardDesafioInfo: { flex: 1 },
  cardDesafioTitulo: { fontSize: 16, fontWeight: '800', color: '#1A1A1A', marginBottom: 4 },
  cardDesafioSubtitulo: { fontSize: 13, color: '#888' },
  cardDesafioSeta: { fontSize: 20, color: '#DB7619', fontWeight: '700' },

  // Seção
  secaoTitulo: {
    fontSize: 18, fontWeight: '800', color: '#1A1A1A',
    paddingHorizontal: 24, marginBottom: 16,
  },

  // Card formação
  cardFormacao: {
    height: 280, marginHorizontal: 24,
    borderRadius: 20, overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  cardFormacaoOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.55)',
    borderRadius: 20,
  },
  cardFormacaoConteudo: { padding: 20 },
  cardFormacaoBadge: {
    backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 20,
    paddingHorizontal: 10, paddingVertical: 4,
    alignSelf: 'flex-start', marginBottom: 10,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.3)',
  },
  cardFormacaoBadgeTexto: { color: '#FFFFFF', fontSize: 10, fontWeight: '700', letterSpacing: 1 },
  cardFormacaoTitulo: { fontSize: 24, fontWeight: '800', color: '#FFFFFF', marginBottom: 6, lineHeight: 30 },
  cardFormacaoInstrutor: { fontSize: 13, color: 'rgba(255,255,255,0.7)', marginBottom: 16 },
  cardFormacaoRodape: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  cardFormacaoPreco: {},
  cardFormacaoPrecoLabel: { fontSize: 11, color: 'rgba(255,255,255,0.6)' },
  cardFormacaoPrecoValor: { fontSize: 18, fontWeight: '800', color: '#FFFFFF' },
  cardFormacaoBotao: {
    backgroundColor: '#DB7619', borderRadius: 10,
    paddingHorizontal: 16, paddingVertical: 10,
  },
  cardFormacaoBotaoTexto: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
});