import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { SettingsProvider } from './src/context/SettingsContext';
import AppNavigator from './src/navigation/AppNavigator';
import LaunchSplash from './src/components/LaunchSplash';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <SafeAreaProvider>
      <SettingsProvider>
        <StatusBar style="light" backgroundColor="#0F2C59" />
        {showSplash ? (
          <LaunchSplash onFinish={() => setShowSplash(false)} />
        ) : (
          <AppNavigator />
        )}
      </SettingsProvider>
    </SafeAreaProvider>
  );
}
