// src/navigation/AppNavigator.js
import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import { useAuth } from '../context/AuthContext';

import LandingScreen from '../screens/LandingScreen';
import RegisterScreen from '../screens/RegisterScreen';
import LoginScreen from '../screens/LoginScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import HomeScreen from '../screens/HomeScreen';
import PreWorkoutScreen from '../screens/PreWorkoutScreen';
import WarmupScreen from '../screens/WarmupScreen';
import WorkoutScreen from '../screens/WorkoutScreen';
import RestScreen from '../screens/RestScreen';
import WorkoutCompleteScreen from '../screens/WorkoutCompleteScreen';
import ProgressScreen from '../screens/ProgressScreen';
import ProfileScreen from '../screens/ProfileScreen';
import CursosScreen from '../screens/CursosScreen';
import FormacaoScreen from '../screens/FormacaoScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: { backgroundColor: '#1A1A1A', borderTopColor: '#333' },
        tabBarActiveTintColor: '#DB7619',
        tabBarInactiveTintColor: '#888',
        tabBarIcon: ({ color, size }) => {
          const icons = {
            Home: 'home-outline',
            CursosScreen: 'barbell-outline',
            ProgressScreen: 'stats-chart-outline',
            ProfileScreen: 'person-outline',
          };
          return <Ionicons name={icons[route.name]} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarLabel: 'Início' }} />
      <Tab.Screen name="CursosScreen" component={CursosScreen} options={{ tabBarLabel: 'Cursos' }} />
      <Tab.Screen name="ProgressScreen" component={ProgressScreen} options={{ tabBarLabel: 'Progresso' }} />
      <Tab.Screen name="ProfileScreen" component={ProfileScreen} options={{ tabBarLabel: 'Perfil' }} />
    </Tab.Navigator>
  );
}

function AppStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen name="PreWorkoutScreen" component={PreWorkoutScreen} />
      <Stack.Screen name="WarmupScreen" component={WarmupScreen} />
      <Stack.Screen name="WorkoutScreen" component={WorkoutScreen} />
      <Stack.Screen name="RestScreen" component={RestScreen} />
      <Stack.Screen name="WorkoutCompleteScreen" component={WorkoutCompleteScreen} />
      <Stack.Screen name="FormacaoScreen" component={FormacaoScreen} />
    </Stack.Navigator>
  );
}

function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="LandingScreen" component={LandingScreen} />
      <Stack.Screen name="OnboardingScreen" component={OnboardingScreen} />
      <Stack.Screen name="RegisterScreen" component={RegisterScreen} />
      <Stack.Screen name="LoginScreen" component={LoginScreen} />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  const { token, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#1A1A1A' }}>
        <ActivityIndicator size="large" color="#DB7619" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {!token ? <AuthStack /> : <AppStack />}
    </NavigationContainer>
  );
}