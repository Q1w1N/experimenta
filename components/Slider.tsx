import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated, { SharedValue, useAnimatedReaction, useAnimatedStyle, useSharedValue } from 'react-native-reanimated';

const SLIDER_WIDTH = 300;

interface SliderProps {
  min: number;
  max: number;
  value: SharedValue<number>;
  isPlaying: SharedValue<boolean>;
}

const Slider = ({ min, max, value, isPlaying }: SliderProps) => {
  const offset = useSharedValue(0);

  const pan = Gesture.Pan().onChange((event) => {
    offset.value = Math.max(0, Math.min(250, offset.value + event.changeX));
  });

  useAnimatedReaction(
    () => offset,
    (offset) => {
      value.value = min + ((max - min) * offset.value) / 250;
    }
  );

  const sliderStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: offset.value }],
    };
  });

  return (
    <GestureHandlerRootView style={styles.container}>
      <View style={styles.sliderTrack}>
        <GestureDetector gesture={pan}>
          <Animated.View style={[styles.sliderHandle, sliderStyle]} />
        </GestureDetector>
      </View>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 32,
  },
  sliderTrack: {
    width: SLIDER_WIDTH,
    height: 50,
    backgroundColor: '#82cab2',
    borderRadius: 25,
    justifyContent: 'center',
    padding: 5,
  },
  sliderHandle: {
    width: 40,
    height: 40,
    backgroundColor: '#f8f9ff',
    borderRadius: 20,
    position: 'absolute',
    left: 5,
  },
});

export default Slider;
