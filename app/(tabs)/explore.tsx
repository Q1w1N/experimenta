import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

const colorsToApply = ['blue', 'red', 'green', 'yellow', 'purple', 'orange', 'pink', 'brown', 'gray', 'black', 'white'];

export default function HomeScreen() {
  const [widths, setWidths] = useState([100, 100]);
  const [heights, setHeights] = useState([100, 100]);
  const [borderRadius, setBorderRadius] = useState([25, 25]);
  const [colors, setColors] = useState([colorsToApply[0], colorsToApply[0]]);

  return (
    <SafeAreaView>
      <View style={styles.container}>
        <View style={styles.animationsContainer}>
          <Animated.View
            style={[
              styles.blueCube,
              {
                width: widths[0],
                height: heights[0],
                backgroundColor: colors[0],
                borderRadius: borderRadius[0],
              },
              styles.blueCubeAnimation,
            ]}
          />
          <Animated.View
            style={[
              styles.blueCube,
              { width: widths[1], height: heights[1], backgroundColor: colors[1], borderRadius: borderRadius[1] },
              styles.blueCubeAnimation,
            ]}
          />
        </View>
        <TouchableOpacity
          onPress={() => {
            setWidths([Math.random() * 350, Math.random() * 350]);
            setHeights([Math.random() * 350, Math.random() * 350]);
            setBorderRadius([Math.floor(Math.random() * 100), Math.floor(Math.random() * 100)]);
            setColors([
              colorsToApply[Math.floor(Math.random() * colorsToApply.length)],
              colorsToApply[Math.floor(Math.random() * colorsToApply.length)],
            ]);
          }}
          style={styles.button}
        >
          <Text style={styles.buttonText}>Animate</Text>
        </TouchableOpacity>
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
