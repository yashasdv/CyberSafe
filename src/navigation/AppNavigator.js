import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MainTabsScreen from '../screens/MainTabsScreen';
import MessageAnalyzerScreen from '../screens/MessageAnalyzerScreen';
import URLCheckerScreen from '../screens/URLCheckerScreen';
import KnowledgeCentreScreen from '../screens/KnowledgeCentreScreen';
import FraudDetailScreen from '../screens/FraudDetailScreen';
import EmergencyScreen from '../screens/EmergencyScreen';
import PreventionScreen from '../screens/PreventionScreen';
import PreventionDetailScreen from '../screens/PreventionDetailScreen';
import AlertsScreen from '../screens/AlertsScreen';
import WhatShouldIDoScreen from '../screens/WhatShouldIDoScreen';
import VerifyScreen from '../screens/VerifyScreen';
import HelpDirectoryScreen from '../screens/HelpDirectoryScreen';
import SettingsScreen from '../screens/SettingsScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="Home" component={MainTabsScreen} />
        <Stack.Screen name="MessageAnalyzer" component={MessageAnalyzerScreen} />
        <Stack.Screen name="URLChecker" component={URLCheckerScreen} />
        <Stack.Screen name="KnowledgeCentre" component={KnowledgeCentreScreen} />
        <Stack.Screen name="FraudDetail" component={FraudDetailScreen} />
        <Stack.Screen name="Emergency" component={EmergencyScreen} />
        <Stack.Screen name="Prevention" component={PreventionScreen} />
        <Stack.Screen name="PreventionDetail" component={PreventionDetailScreen} />
        <Stack.Screen name="Alerts" component={AlertsScreen} />
        <Stack.Screen name="WhatShouldIDo" component={WhatShouldIDoScreen} />
        <Stack.Screen name="Verify" component={VerifyScreen} />
        <Stack.Screen name="HelpDirectory" component={HelpDirectoryScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
