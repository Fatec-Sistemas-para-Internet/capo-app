// capo-app/src/components/ExerciseAnimation.js
import React, { useState, useEffect } from 'react';
import { Image } from 'react-native';

export default function ExerciseAnimation({ imageStartUrl, imageEndUrl, size = 280 }) {
  const [showStart, setShowStart] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowStart(prev => !prev);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Image
      source={{ uri: showStart ? imageStartUrl : imageEndUrl }}
      style={{ width: size, height: size }}
      resizeMode="contain"
    />
  );
}