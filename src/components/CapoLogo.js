// src/components/CapoLogo.js
import React from 'react';
import { Text } from 'react-native';
import { useFonts, Galindo_400Regular } from '@expo-google-fonts/galindo';

export default function CapoLogo({ size = 48 }) {
  const [fontsLoaded] = useFonts({ Galindo_400Regular });

  if (!fontsLoaded) return null;

  return (
    <Text style={{ fontFamily: 'Galindo_400Regular', fontSize: size, color: '#DB7619' }}>
      CAPO
    </Text>
  );
}