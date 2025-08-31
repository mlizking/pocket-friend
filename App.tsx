import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Provider as PaperProvider, MD3LightTheme } from 'react-native-paper';

// Screens
import HomeScreen from './src/screens/HomeScreen';
import EncourageScreen from './src/screens/EncourageScreen';
import VentScreen from './src/screens/VentScreen';
import ArticleScreen from './src/screens/ArticleScreen';

export type RootStackParamList = {
  Home: undefined;
  Encourage: undefined;
  Vent: undefined;
  Article: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

// Custom theme
const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#6B73FF',
    secondary: '#9C27B0',
    tertiary: '#FF6B9D',
    surface: '#F8F9FF',
    background: '#FFFFFF',
  },
};

export default function App() {
  return (
    <PaperProvider theme={theme}>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{
            headerStyle: {
              backgroundColor: theme.colors.primary,
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}
        >
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{ title: 'Pocket Friend 🤗' }}
          />
          <Stack.Screen
            name="Encourage"
            component={EncourageScreen}
            options={{ title: 'ให้กำลังใจ 💪' }}
          />
          <Stack.Screen
            name="Vent"
            component={VentScreen}
            options={{ title: 'บ่น & ระบาย 💭' }}
          />
          <Stack.Screen
            name="Article"
            component={ArticleScreen}
            options={{ title: 'บทความน่าสนใจ 📚' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
      <StatusBar style="light" />
    </PaperProvider>
  );
}