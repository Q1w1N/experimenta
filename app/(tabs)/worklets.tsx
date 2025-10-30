import { useCallback } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Gesture, GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue, withSequence, withTiming } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const xPosition = useSharedValue(0);
  const buttonOpacity = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: xPosition.value }],
    };
  });

  const jamIt = useCallback(() => {
    const intervalId = setInterval(() => {
      const start = Date.now();
      const end = start + 50;

      // Busy loop for 10 seconds
      console.log('Jamming!');
      while (Date.now() < end) {
        // JAM JS!
        // This will block the JS thread for 10 seconds
      }
      console.log('Done jamming!');
    }, 50);
  }, []);

  const panGesture = Gesture.Pan()
    .onUpdate((e) => {
      xPosition.value = e.translationX;
    })
    .onEnd((e) => {
      xPosition.value = 0;
    });

  const tapGesture = Gesture.Tap().onBegin(() => {
    buttonOpacity.value = withSequence(withTiming(0.6, { duration: 10 }), withTiming(1, { duration: 300 }));
    xPosition.value = withTiming(Math.random() * 100, { duration: 100 });
  });

  return (
    <SafeAreaView>
      <View style={styles.container}>
        <GestureHandlerRootView>
          <GestureDetector gesture={panGesture}>
            <View style={styles.animationsContainer}>
              <Animated.View
                style={[
                  styles.blueCube,
                  {
                    width: 100,
                    height: 100,
                    backgroundColor: 'blue',
                    borderRadius: 25,
                  },
                  animatedStyle,
                ]}
              />
            </View>
          </GestureDetector>
          <TouchableOpacity
            onPress={() => {
              jamIt();
              // position.value = { x: Math.random() * 350, y: Math.random() * 350 };
            }}
            style={styles.button}
          >
            <Text style={styles.buttonText}>Jam</Text>
          </TouchableOpacity>
          <GestureDetector gesture={tapGesture}>
            <Animated.View
              //   onPress={() => {
              //     // jamIt();
              //     xPosition.value = withTiming(Math.random() * 100, { duration: 100 });
              //   }}
              style={[styles.button, { opacity: buttonOpacity }]}
            >
              <Text style={styles.buttonText}>Animate</Text>
            </Animated.View>
          </GestureDetector>
        </GestureHandlerRootView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    width: '100%',
    height: '100%',
    padding: 15,
    paddingBottom: 60,
  },
  animationsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  button: {
    width: 100,
    height: 50,
    backgroundColor: 'purple',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  blueCube: {
    width: 100,
    height: 100,
    backgroundColor: 'blue',
    shadowColor: 'black',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    borderRadius: 25,
  },
  blueCubeAnimation: {
    transitionProperty: ['width', 'height', 'backgroundColor', 'borderRadius'],
    transitionDuration: '300ms',
    transitionTimingFunction: 'ease-in-out',
  },
});
