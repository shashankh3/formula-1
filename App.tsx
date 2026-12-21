import 'react-native-gesture-handler';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { GameProvider } from './src/context/GameContext';
import { HabitProvider } from './src/context/HabitContext';
import { DailyCoachProvider } from './src/context/DailyCoachContext';
import AppShell from './src/components/AppShell';
import OTAUpdateBanner from './src/components/OTAUpdateBanner';

export default function App() {
  return (
    <SafeAreaProvider>
      <GestureHandlerRootView style={styles.root}>
        <GameProvider>
          <HabitProvider>
            <DailyCoachProvider>
              <StatusBar style="dark" />
              <View style={styles.container}>
                <OTAUpdateBanner />
                <AppShell />
              </View>
            </DailyCoachProvider>
          </HabitProvider>
        </GameProvider>
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F5F5F2',
  },
  container: {
    flex: 1,
    backgroundColor: '#F5F5F2',
  },
});
