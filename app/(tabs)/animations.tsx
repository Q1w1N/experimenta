import { Pizza } from '@/components/Pizza';
import Slider from '@/components/Slider';
import { useCallback } from 'react';
import { Button, StyleSheet, View } from 'react-native';
import {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

const MIN = 0;
const MAX = 4;

export default function AnimationsScreen() {
  const progress = useSharedValue(MIN);
  const isPlaying = useSharedValue(false);

  const startAnimation = useCallback(() => {
    progress.value = 0;
    progress.value = withSequence(
      withTiming(1, { duration: 1000, easing: Easing.linear }), // Appear from right side with Skew
      withTiming(2, { duration: 1000, easing: Easing.linear }), // Form in place
      withTiming(3, { duration: 1000, easing: Easing.linear }), // Rotation
      withTiming(4, { duration: 1000, easing: Easing.linear }) // Rotation
    );
    isPlaying.value = true;
  }, []);

  const stopAnimation = useCallback(() => {
    progress.value = 0;
    cancelAnimation(progress);
    isPlaying.value = false;
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: progress.value }],
    };
  });

  return (
    <SafeAreaView>
      <View style={styles.container}>
        <View style={styles.animationsContainer}>
          <Pizza progress={progress} />
        </View>
        <View style={styles.sliderContainer}>
          <View style={styles.buttonContainer}>
            <Button title="Play" onPress={startAnimation} />
            <Button title="Stop" onPress={stopAnimation} />
          </View>
          <Slider min={MIN} max={MAX} value={progress} isPlaying={isPlaying} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    width: '100%',
    height: '100%',
    padding: 10,
    paddingBottom: 60,
  },
  animationsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sliderContainer: {
    maxHeight: 100,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 10,
  },
});
