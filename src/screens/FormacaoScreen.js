// src/screens/FormacaoScreen.js
import React from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, ImageBackground, Linking, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const BANNER_CURSO = 'https://res.cloudinary.com/djnqd3fkb/image/upload/q_auto/f_auto/v1779760462/Captura_de_tela_2026-05-25_225147_hb2aaz.png';
const URL_MATRICULA = 'https://powercapoeira.ead.guru/ead/enroll/formacao-power-capoeira/authenticate/';

const FAQ = [
  {
    pergunta: 'Quando poderei começar?',
    resposta: 'O curso já está disponível e você terá acesso assim que o pagamento da matrícula for confirmado.',
  },
  {
    pergunta: 'O curso possui certificado?',
    resposta: 'Sim, o curso possui certificado e você irá recebê-lo após terminar todas as atividades propostas. Será entregue via PDF com código único de validação e carga horária de 30 horas.',
  },
  {
    pergunta: 'Qual a duração do curso?',
    resposta: 'O curso possui o equivalente a 30 horas.',
  },
  {
    pergunta: 'Por quanto tempo poderei acessar?',
    resposta: 'Você poderá acessar o curso durante 180 dias a partir da validação da matrícula.',
  },
  {
    pergunta: 'Quais são as formas de pagamento?',
    resposta: 'Boleto bancário, Cartão de crédito ou Pix. Parcelamento em até 12x no cartão, podendo incidir juros.',
  },
  {
    pergunta: 'Posso fazer o curso fora do Brasil?',
    resposta: 'Sim, você pode acessar de qualquer lugar do mundo. Para pagamentos internacionais, utilize cartão de crédito internacional.',
  },
];

async function abrirMatricula() {
  try {
    await Linking.openURL(URL_MATRICULA);
  } catch {
    Alert.alert('Erro', 'Não foi possível abrir o link.');
  }
}

export default function FormacaoScreen({ navigation }) {
  return (
    <SafeAreaView style={s.safe} edges={['bottom']}>
      <ScrollView style={s.scroll} showsVerticalScrollIndicator={false}>

        {/* Banner */}
        <ImageBackground source={{ uri: BANNER_CURSO }} style={s.banner}>
          <View style={s.bannerOverlay} />
          <TouchableOpacity onPress={() => navigation.goBack()} style={s.voltar}>
            <Text style={s.voltarTexto}>← Voltar</Text>
          </TouchableOpacity>
          <View style={s.bannerConteudo}>
            <Text style={s.bannerTitulo}>Formação{'\n'}Power Capoeira®</Text>
            <Text style={s.bannerInstrutor}>Michelle Carneiro Dos Santos Silva</Text>
          </View>
        </ImageBackground>

        {/* Preço e CTA */}
        <View style={s.ctaContainer}>
          <View>
            <Text style={s.ctaPrecoLabel}>Investimento</Text>
            <Text style={s.ctaPreco}>R$ 1.200</Text>
            <Text style={s.ctaParcelado}>ou 12x de R$ 100,00</Text>
          </View>
          <TouchableOpacity style={s.ctaBotao} onPress={abrirMatricula}>
            <Text style={s.ctaBotaoTexto}>Acessar site ↗</Text>
          </TouchableOpacity>
        </View>

        {/* Sobre o curso */}
        <View style={s.secao}>
          <Text style={s.secaoTitulo}>Sobre o curso</Text>
          <Text style={s.secaoTexto}>
            Quer aprender uma metodologia exclusiva e aprofundar nos sistemas de treinamento? Power Capoeira® é uma proposta de condicionamento físico com os movimentos da capoeira utilizando metodologia exclusiva para atingir objetivos específicos.
          </Text>
          <Text style={s.secaoTexto}>
            Treinamento integrado com movimentos e sequências exclusivas, utilizando elásticos e equipamentos para promover o bem estar. Circuito multifuncional para treinos outdoor ou indoor, trabalhando todas as habilidades biomotoras fundamentais de maneira integrada.
          </Text>
          <Text style={s.secaoTexto}>
            Uma aula ritmada com a ginga brasileira e ritmo remixado. Jogos lúdicos e danças como o samba trazem o aspecto brincante desta arte.
          </Text>
        </View>

        {/* Destaques */}
        <View style={s.destaques}>
          {[
            { icone: '🏠', label: 'Em casa' },
            { icone: '⏱', label: '30 horas' },
            { icone: '📜', label: 'Certificado' },
            { icone: '🌍', label: 'Internacional' },
          ].map((item) => (
            <View key={item.label} style={s.destaqueItem}>
              <Text style={s.destaqueIcone}>{item.icone}</Text>
              <Text style={s.destaqueLabel}>{item.label}</Text>
            </View>
          ))}
        </View>

        {/* Sobre a instrutora */}
        <View style={s.secao}>
          <Text style={s.secaoTitulo}>Sobre a instrutora</Text>
          <Text style={s.instrutoraNome}>Michelle Carneiro Dos Santos Silva</Text>
          <Text style={s.secaoTexto}>
            Profissional de Ed. Física com especialização em Treinamento Funcional e Personal Trainer. Treina capoeira há mais de 20 anos, com cursos de NeoPilates, Pilates solo e ginástica para terceira idade. Pós-graduada em saúde corpo mente e cuidados integrativos.
          </Text>
        </View>

        {/* FAQ */}
        <View style={s.secao}>
          <Text style={s.secaoTitulo}>Perguntas frequentes</Text>
          {FAQ.map((item, index) => (
            <View key={index} style={s.faqItem}>
              <Text style={s.faqPergunta}>{item.pergunta}</Text>
              <Text style={s.faqResposta}>{item.resposta}</Text>
            </View>
          ))}
        </View>

        {/* CTA final */}
        <TouchableOpacity style={s.ctaFinal} onPress={abrirMatricula}>
          <Text style={s.ctaFinalTexto}>Quero me matricular ↗</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  scroll: { flex: 1 },

  // Banner
  banner: { height: 280, justifyContent: 'space-between', padding: 24 },
  bannerOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.6)' },
  voltar: { alignSelf: 'flex-start', marginTop: 8 },
  voltarTexto: { color: '#FFFFFF', fontSize: 15, fontWeight: '600' },
  bannerConteudo: { },
  bannerTitulo: { fontSize: 28, fontWeight: '800', color: '#FFFFFF', lineHeight: 34, marginBottom: 8 },
  bannerInstrutor: { fontSize: 13, color: 'rgba(255,255,255,0.7)' },

  // CTA preço
  ctaContainer: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 24, paddingVertical: 20,
    borderBottomWidth: 1, borderBottomColor: '#E5E5E5',
  },
  ctaPrecoLabel: { fontSize: 11, color: '#888', textTransform: 'uppercase', letterSpacing: 0.5 },
  ctaPreco: { fontSize: 24, fontWeight: '800', color: '#1A1A1A' },
  ctaParcelado: { fontSize: 12, color: '#888' },
  ctaBotao: {
    backgroundColor: '#DB7619', borderRadius: 12,
    paddingHorizontal: 20, paddingVertical: 14,
  },
  ctaBotaoTexto: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },

  // Seções
  secao: { paddingHorizontal: 24, paddingVertical: 20, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  secaoTitulo: { fontSize: 18, fontWeight: '800', color: '#1A1A1A', marginBottom: 12 },
  secaoTexto: { fontSize: 14, color: '#444', lineHeight: 22, marginBottom: 10 },

  // Destaques
  destaques: {
    flexDirection: 'row', justifyContent: 'space-around',
    paddingVertical: 20, paddingHorizontal: 24,
    borderBottomWidth: 1, borderBottomColor: '#F0F0F0',
    backgroundColor: '#FAFAFA',
  },
  destaqueItem: { alignItems: 'center', gap: 6 },
  destaqueIcone: { fontSize: 24 },
  destaqueLabel: { fontSize: 12, color: '#888', fontWeight: '600' },

  // Instrutora
  instrutoraNome: { fontSize: 15, fontWeight: '700', color: '#DB7619', marginBottom: 8 },

  // FAQ
  faqItem: {
    marginBottom: 16, backgroundColor: '#FAFAFA',
    borderRadius: 12, padding: 16,
    borderWidth: 1, borderColor: '#E5E5E5',
  },
  faqPergunta: { fontSize: 14, fontWeight: '700', color: '#1A1A1A', marginBottom: 6 },
  faqResposta: { fontSize: 13, color: '#666', lineHeight: 20 },

  // CTA final
  ctaFinal: {
    backgroundColor: '#DB7619', borderRadius: 14,
    marginHorizontal: 24, marginTop: 24,
    paddingVertical: 18, alignItems: 'center',
  },
  ctaFinalTexto: { color: '#FFFFFF', fontSize: 16, fontWeight: '800' },
});