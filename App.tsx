/**
 * Pet Seguro — SSP/TO
 * App React Native (Android primeiro), migrado do protótipo Figma Make (branch prototype).
 *
 * @format
 */

import './global.css';
import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RootNavigator } from './src/navigation/RootNavigator';
import { PS } from './src/theme/tokens';

const theme = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: PS.gray50, primary: PS.blue },
};

function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <NavigationContainer theme={theme}>
        <RootNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;
