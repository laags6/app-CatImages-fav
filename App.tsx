import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Provider as PaperProvider } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Gerador from './src/telas/Gerador';
import Favoritos from './src/telas/Favoritos';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <PaperProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            tabBarActiveTintColor: '#38ac1bff',
            headerShown: false,
          }}
        >
          <Tab.Screen
            name='Gerar Gatinhos'
            component={Gerador}
            options={{
              tabBarIcon: ({ color, size }) => (
                <MaterialCommunityIcons name='cat' color={color} size={size} />
              ),
            }}
          />
          <Tab.Screen
            name='Favoritos'
            component={Favoritos}
            options={{
              tabBarIcon: ({ color, size }) => (
                <MaterialCommunityIcons name='heart' color={color} size={size} />
              ),
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}