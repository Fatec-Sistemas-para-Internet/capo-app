// src/screens/LandingScreen.js
import React, { useRef, useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  ImageBackground, Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CapoLogo from '../components/CapoLogo';

const { width } = Dimensions.get('window');

const SLIDES = [
  {
    key: '1',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800',
    titulo: 'Desafio 21 dias',
    descricao: 'Transforme seu corpo e sua mente com treinos que você pode fazer em qualquer lugar.',
    showLogo: true,
    isUltimo: false,
  },
  {
    key: '2',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800',
    titulo: 'Sem equipamentos',
    descricao: 'Todos os exercícios usam apenas o peso do seu próprio corpo. Sem academia, sem desculpas.',
    showLogo: false,
    isUltimo: false,
  },
  {
    key: '3',
    image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=800',
    titulo: 'Para todos os perfis',
    descricao: 'Do iniciante ao avançado, o app identifica seu nível e monta um plano personalizado para você.',
    showLogo: false,
    isUltimo: true,
  },
];

export default function LandingScreen({ navigation }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatRef = useRef(null);

  function onViewableItemsChanged({ viewableItems }) {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index);
    }
  }

  const viewabilityConfig = { viewAreaCoveragePercentThreshold: 50 };

  function avancarSlide() {
    const next = currentIndex + 1;
    if (next < SLIDES.length) {
      flatRef.current?.scrollToIndex({ index: next, animated: true });
    }
  }

  const isUltimo = currentIndex === SLIDES.length - 1;

  return (
    <View style={s.container}>
      {/* Indicadores de ponto */}
      <View style={s.indicadoresContainer}>
        {SLIDES.map((_, i) => (
          <View key={i} style={[s.ponto, i === currentIndex && s.pontoAtivo]} />
        ))}
      </View>

      {/* Slides */}
      <FlatList
        ref={flatRef}
        data={SLIDES}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.key}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        scrollEnabled={true}
        renderItem={({ item }) => (
          <ImageBackground
            source={{ uri: item.image }}
            style={s.slide}
            imageStyle={{ opacity: 0.55 }}
          >
            <View style={s.slideContent}>
              {item.showLogo && <CapoLogo size={56} />}
              <Text style={s.titulo}>{item.titulo}</Text>
              <Text style={s.descricao}>{item.descricao}</Text>
            </View>
          </ImageBackground>
        )}
      />

      {/* Rodapé */}
      <SafeAreaView style={s.rodape} edges={['bottom']}>
        {isUltimo ? (
          // Último slide — mostrar os dois botões
          <>
            <TouchableOpacity
              style={s.botaoPrimario}
              onPress={() => navigation.navigate('OnboardingScreen')}
            >
              <Text style={s.botaoPrimarioTexto}>Descobrir meu nível</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={s.botaoSecundario}
              onPress={() => navigation.navigate('LoginScreen')}
            >
              <Text style={s.botaoSecundarioTexto}>Já tenho conta → Entrar</Text>
            </TouchableOpacity>
          </>
        ) : (
          // Slides 1 e 2 — só o botão continuar
          <TouchableOpacity style={s.botaoPrimario} onPress={avancarSlide}>
            <Text style={s.botaoPrimarioTexto}>Continuar</Text>
          </TouchableOpacity>
        )}
      </SafeAreaView>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1A1A1A' },
  indicadoresContainer: {
    position: 'absolute', top: 56, alignSelf: 'center',
    flexDirection: 'row', gap: 6, zIndex: 10,
  },
  ponto: {
    width: 6, height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.3)',
  },
  pontoAtivo: {
    width: 20, backgroundColor: '#DB7619',
  },
  slide: { width, flex: 1, backgroundColor: '#1A1A1A' },
  slideContent: {
    flex: 1, justifyContent: 'flex-end', padding: 32, paddingBottom: 180,
  },
  titulo: { color: '#FFFFFF', fontSize: 32, fontWeight: '800', marginTop: 12, marginBottom: 12 },
  descricao: { color: '#DDDDDD', fontSize: 16, lineHeight: 24 },
  rodape: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    paddingHorizontal: 24, paddingBottom: 32, paddingTop: 16,
    backgroundColor: 'rgba(26,26,26,0.85)',
  },
  botaoPrimario: {
    backgroundColor: '#DB7619', borderRadius: 12,
    paddingVertical: 16, alignItems: 'center', marginBottom: 12,
  },
  botaoPrimarioTexto: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  botaoSecundario: { alignItems: 'center', paddingVertical: 8 },
  botaoSecundarioTexto: { color: '#DB7619', fontSize: 14 },
});