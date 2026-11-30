import 'react-native-gesture-handler';
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AuthProvider } from './src/context/AuthContext';
import { MenuProvider } from './src/context/MenuContext';
import { OrderProvider } from './src/context/OrderContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" backgroundColor="#FF6B35" />
      <AuthProvider>
        <MenuProvider>
          <OrderProvider>
            <AppNavigator />
          </OrderProvider>
        </MenuProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
