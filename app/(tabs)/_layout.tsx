import { Tabs } from 'expo-router';
import React from 'react';
import { Platform } from 'react-native';

import { HapticTab } from '@/components/HapticTab';
import { IconSymbol } from '@/components/ui/IconSymbol';
import TabBarBackground from '@/components/ui/TabBarBackground';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarBackground: TabBarBackground,
        tabBarStyle: Platform.select({
          ios: {
            // Use a transparent background on iOS to show the blur effect
            position: 'absolute',
          },
          default: {},
        }),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'V3',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="0.circle.fill.ar" color={color} />,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'V4',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="0.circle.hi" color={color} />,
        }}
      />
      <Tabs.Screen
        name="worklets"
        options={{
          title: 'Worklets',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="0.circle.hi" color={color} />,
        }}
      />
    </Tabs>
  );
}
