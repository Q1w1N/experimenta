import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Extrapolation, interpolate, SharedValue, useAnimatedStyle } from 'react-native-reanimated';

interface TriangleProps {
  size?: number;
  color?: string;
  rotation?: number;
  progress: SharedValue<number>;
  endX: number;
  endY: number;
}

export const PizzaSlice: React.FC<TriangleProps> = ({
  size = 100,
  color = 'orange',
  rotation = '0deg',
  progress,
  endX = 0,
  endY = 0,
}) => {
  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateY: interpolate(progress.value, [2.9, 4], [0, endY], Extrapolation.CLAMP) },
        { translateX: interpolate(progress.value, [2.9, 4], [0, endX], Extrapolation.CLAMP) },
        { scale: interpolate(progress.value, [2.9, 4], [1, 3], Extrapolation.CLAMP) },
      ],
    };
  });
  return (
    <Animated.View style={animatedStyle}>
      <View
        style={[
          styles.triangle,
          { transformOrigin: 'top', transform: [{ rotate: `${rotation}deg` }] },
          {
            borderBottomWidth: size - 14,
            borderLeftWidth: size / 2,
            borderRightWidth: size / 2,
            borderBottomColor: color,
          },
        ]}
      />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  triangle: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopWidth: 0,
    borderTopColor: 'transparent',
  },
});

export default PizzaSlice;
