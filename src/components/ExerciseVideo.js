// src/components/ExerciseVideo.js
import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { useVideoPlayer, VideoView } from 'expo-video';

const { width } = Dimensions.get('window');
const VIDEO_WIDTH = width - 48;
const VIDEO_HEIGHT = VIDEO_WIDTH * (9 / 16);

export default function ExerciseVideo({ videoUrl }) {
  const player = useVideoPlayer(videoUrl || '', (p) => {
    p.loop = true;
    p.muted = true;
    p.play();
  });

  return (
    <View style={s.container}>
      <VideoView
        player={player}
        style={s.video}
        contentFit="cover"
        nativeControls={false}
      />
    </View>
  );
}

const s = StyleSheet.create({
  container: {
    width: VIDEO_WIDTH,
    height: VIDEO_HEIGHT,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#000',
  },
  video: {
    width: VIDEO_WIDTH,
    height: VIDEO_HEIGHT,
  },
});