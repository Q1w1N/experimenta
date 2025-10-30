import AmazingLiveActivityModule from '@/modules/live-activity/src/AmazingLiveActivityModule';
import { Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSharedValue } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

const colorsToApply = ['blue', 'red', 'green', 'yellow', 'purple', 'orange', 'pink', 'brown', 'gray', 'black', 'white'];

export default function HomeScreen() {
  const randomWidth = useSharedValue([100, 100]);
  const randomOpacity = useSharedValue([1, 1]);
  const randomHeight = useSharedValue([100, 100]);
  const randomBorderRadius = useSharedValue([25, 25]);
  const randomColor = useSharedValue([colorsToApply[0], colorsToApply[0]]);

  return (
    <SafeAreaView>
      <View style={styles.container}>
        <View style={styles.animationsContainer}>
          <Pressable
            onPress={() => {
              AmazingLiveActivityModule?.startActivity('liveActivity', '🔥', 'STREAM VIEWERS SAY HI');
            }}
            style={({ pressed }) => {
              return {
                width: 100,
                height: 50,
                borderRadius: 25,
                justifyContent: 'center',
                alignItems: 'center',
                color: 'white',
                backgroundColor: pressed ? 'cyan' : 'magenta',
              };
            }}
          >
            <Text style={{ color: 'white', fontSize: 16, fontWeight: 'bold' }}>Hello</Text>
          </Pressable>
        </View>
        <TouchableOpacity
          onPress={() => {
            randomWidth.value = [Math.random() * 350, Math.random() * 350];
            randomOpacity.value = [Math.random(), Math.random()];
            randomHeight.value = [Math.random() * 350, Math.random() * 350];
            randomBorderRadius.value = [Math.floor(Math.random() * 100), Math.floor(Math.random() * 100)];
            randomColor.value = [
              colorsToApply[Math.floor(Math.random() * colorsToApply.length)],
              colorsToApply[Math.floor(Math.random() * colorsToApply.length)],
            ];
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
  },
  button: {
    width: 100,
    height: 50,
    backgroundColor: 'blue',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  redCube: {
    width: 100,
    height: 100,
    backgroundColor: 'red',
    shadowColor: 'black',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    borderRadius: 25,
  },
});
