// src/navigation/AppNavigator.tsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import CreateFormScreen from '../screens/CreateFormScreen';

export type RootStackParamList = {
  Home: undefined;
  CreateForm: undefined;
  // posteriormente: ViewForm: { formId: number } | undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator(): React.JSX.Element {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerTitleAlign: 'center',
        contentStyle: { backgroundColor: '#f8fafc' },
      }}
    >
      <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Formulários' }} />
      <Stack.Screen name="CreateForm" component={CreateFormScreen} options={{ title: 'Criar Formulário' }} />
    </Stack.Navigator>
  );
}
