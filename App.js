import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import FormScreen from './FormScreen';
import Screen from './Screen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Form">
        <Stack.Screen name="Form" component={FormScreen} options={{ title: 'Student Form', headerStyle: { backgroundColor: '#F7F7F7' } }} />
        <Stack.Screen name="Confirm" component={Screen} options={{ title: 'Confirmation Details', headerStyle: { backgroundColor: '#F7F7F7' } }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}