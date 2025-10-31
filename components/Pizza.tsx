import { View } from 'react-native';
import Animated, { Extrapolation, interpolate, SharedValue, useAnimatedStyle } from 'react-native-reanimated';
import PizzaSlice from './PizzaSlice';

export const Pizza = ({ progress }: { progress: SharedValue<number> }) => {
  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateY: interpolate(progress.value, [0, 1], [0, 0], Extrapolation.CLAMP) },
        { scale: interpolate(progress.value, [0, 1], [0, 1], Extrapolation.CLAMP) },
        { rotateX: `${interpolate(progress.value, [0, 2], [80, 0], Extrapolation.CLAMP)}deg` },
        { rotate: `${interpolate(progress.value, [1.5, 3], [0, 720], Extrapolation.CLAMP)}deg` },
      ],
    };
  });

  return (
    <Animated.View style={[animatedStyle, { width: 100, height: 100, position: 'relative' }]}>
      <View style={{ position: 'absolute', top: 50, left: 0, right: 0, bottom: 0, zIndex: 1000 / 2 }}>
        <PizzaSlice size={100} color="orange" progress={progress} endX={0} endY={0} />
      </View>
      <View style={{ position: 'absolute', top: 50, left: 0, right: 0, bottom: 0, zIndex: 1000 }}>
        <PizzaSlice size={100} color="blue" rotation={60} progress={progress} endX={-1000 / 2} endY={1000 / 2} />
      </View>
      <View style={{ position: 'absolute', top: 50, left: 0, right: 0, bottom: 0, zIndex: 1000 / 2 }}>
        <PizzaSlice size={100} color="cyan" rotation={120} progress={progress} endX={-1000 / 2} endY={-1000 / 2} />
      </View>
      <View style={{ position: 'absolute', top: 50, left: 0, right: 0, bottom: 0, zIndex: 1000 / 2 }}>
        <PizzaSlice size={100} color="green" rotation={180} progress={progress} endX={0} endY={-2000} />
      </View>
      <View style={{ position: 'absolute', top: 50, left: 0, right: 0, bottom: 0, zIndex: 1000 / 2 }}>
        <PizzaSlice size={100} color="yellow" rotation={240} progress={progress} endX={1000 / 2} endY={-1000 / 2} />
      </View>
      <View style={{ position: 'absolute', top: 50, left: 0, right: 0, bottom: 0, zIndex: 1000 / 2 }}>
        <PizzaSlice size={100} color="red" rotation={300} progress={progress} endX={1000 / 2} endY={1000 / 2} />
      </View>
    </Animated.View>
  );
};
