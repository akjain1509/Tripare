import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LaunchList from './src/screens/LaunchList';
import LaunchDetailsScreen from './src/screens/LaunchDetailsScreen';
// import LaunchDetailsScreen from './src/screens/LaunchDetails';

export type RootStackParamList = {
  LaunchList: undefined;
  LaunchDetails: { launchId: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="LaunchList">
        <Stack.Screen
          name="LaunchList"
          component={LaunchList}
          options={{ title: 'Tripare — Launches' }}
        />
        <Stack.Screen
          name="LaunchDetails"
          component={LaunchDetailsScreen}
          options={{ title: 'Launch Details' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
