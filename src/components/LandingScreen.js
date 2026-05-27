// capo-app/src/screens/LandingScreen.js
import React, { useRef, useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  ImageBackground, Dimensions, StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CapoLogo from '../components/CapoLogo';

const { width, height } = Dimensions.get('window');

const SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800',
    title: 'Desafio 21 dias',
    description: 'Transforme seu corpo e sua mente com treinos que você pode fazer em qualquer lugar. Em apenas 21 dias.',
    showLogo: true,
  },
  {
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800',
    title: 'Sem equipamentos',
    description: 'Todos os exercícios usam apenas o peso do seu próprio corpo. Sem academia, sem desculpas.',
    showLogo: false,
  },
  {
    image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=800',
    title: 'Para todos os perfis',
    description: 'Do iniciante ao avançado, o app identifica seu nível e monta um plano personalizado para você.',
    showLogo: false,
  },
];

export default function LandingScreen({ navigation }) {
  const scrollRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  function handleScroll(event) {
    const index = Math.round(event.nativeEvent.contentOffset.x / width);
    setCurrentIndex(index);
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Indicador de página */}
      <View style={styles.pageIndicator}>
        <Text style={styles.pageIndicatorText}>{currentIndex + 1}/{SLIDES.length}</Text>
      </View>

      {/* Slides */}
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        style={{ flex: 1 }}
      >
        {SLIDES.map((slide, index) => (
          <ImageBackground
            key={index}
            source={{ uri: slide.image }}
            style={styles.slide}
            imageStyle={{ opacity: 0.55 }}
          >
            <View style={styles.overlay} />
            <View style={styles.slideContent}>
              {slide.showLogo && (
                <View style={styles.logoWrapper}>
                  <CapoLogo size={64} />
                </View>
              )}
              <Text style={styles.slideTitle}>{slide.title}</Text>
              <Text style={styles.slideDescription}>{slide.description}</Text>
            </View>
          </ImageBackground>
        ))}
      </ScrollView>

      {/* Dots */}
      <View style={styles.dotsContainer}>
        {SLIDES.map((_, i) => (
          <View
            key={i}
            style={[styles.dot, i === currentIndex && styles.dotActive]}
          />
        ))}
      </View>

      {/* Rodapé */}
      <SafeAreaView edges={['bottom']} style={styles.footer}>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => navigation.navigate('Register')}
        >
          <Text style={styles.primaryButtonText}>Continuar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.secondaryButtonText}>Já tenho conta → Entrar</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  pageIndicator: {
    position: 'absolute',
    top: 56,
    right: 24,
    zIndex: 10,
    backgroundColor: 'rgba(0,0,0,0.4)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  pageIndicatorText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
  slide: {
    width,
    height,
    justifyContent: 'flex-end',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  slideContent: {
    paddingHorizontal: 32,
    paddingBottom: 220,
  },
  logoWrapper: {
    marginBottom: 16,
  },
  slideTitle: {
    fontSize: 36,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 12,
    lineHeight: 42,
  },
  slideDescription: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.85)',
    lineHeight: 24,
  },
  dotsContainer: {
    position: 'absolute',
    bottom: 160,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.4)',
  },
  dotActive: {
    backgroundColor: '#DB7619',
    width: 24,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    paddingHorizontal: 24,
    paddingBottom: 24,
    paddingTop: 16,
    backgroundColor: 'rgba(0,0,0,0.6)',
    gap: 12,
  },
  primaryButton: {
    backgroundColor: '#DB7619',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
  secondaryButton: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  secondaryButtonText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
  },
});