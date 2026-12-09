import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { MenuProvider } from './src/context/MenuContext';
import HomeScreen from './src/screens/HomeScreen';
import ManageMenuScreen from './src/screens/ManageMenuScreen';
import FilterMenuScreen from './src/screens/FilterMenuScreen';
import { COLORS } from './src/constants/theme';

const Stack = createNativeStackNavigator();

const headerOptions = (backgroundColor) => ({
  headerStyle: { backgroundColor },
  headerTintColor: COLORS.white,
  headerTitleStyle: { fontWeight: '700' },
});

export default function App() {
  return (
    <SafeAreaProvider>
      <MenuProvider>
        <NavigationContainer>
          <StatusBar style="light" />
          <Stack.Navigator initialRouteName="Home">
            <Stack.Screen
              name="Home"
              component={HomeScreen}
              options={{ title: "Christoffel's Menu", ...headerOptions(COLORS.navy) }}
            />
            <Stack.Screen
              name="ManageMenu"
              component={ManageMenuScreen}
              options={{ title: 'Manage Menu', ...headerOptions(COLORS.navy) }}
            />
            <Stack.Screen
              name="FilterMenu"
              component={FilterMenuScreen}
              options={{ title: 'Search & Filter', ...headerOptions(COLORS.green) }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </MenuProvider>
    </SafeAreaProvider>
  );
}
