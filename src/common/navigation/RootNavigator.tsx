import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuthStore } from '@/common/stores/auth/auth.store';
import Loading from '@/shared/components/feedback/Loading';

import LoginScreen from '@/features/auth/screens/LoginScreen';
import HomeScreen from '@/features/home/screens/HomeScreen';
import UsersListScreen from '@/features/users/screens/UsersListScreen';
import UserDetailScreen from '@/features/users/screens/UserDetailScreen';
import ProfileScreen from '@/features/profile/screens/ProfileScreen';
import SettingsScreen from '@/features/settings/screens/SettingsScreen';

export type AuthStackParamList = { Login: undefined; };
export type AppStackParamList = { Home: undefined; Users: undefined; UserDetail: { id: string }; Profile: undefined; Settings: undefined; };

const AuthStack = createNativeStackNavigator<AuthStackParamList>();
const AppStack = createNativeStackNavigator<AppStackParamList>();

export default function RootNavigator() {
  const { accessToken, isHydrated } = useAuthStore();
  if (!isHydrated) return <Loading />;

  if (!accessToken) {
    return (
      <AuthStack.Navigator>
        <AuthStack.Screen name="Login" component={LoginScreen} options={{ title: 'Sign in' }} />
      </AuthStack.Navigator>
    );
  }
  return (
    <AppStack.Navigator>
      <AppStack.Screen name="Home" component={HomeScreen} options={{ title: 'Home' }} />
      <AppStack.Screen name="Users" component={UsersListScreen} options={{ title: 'Users' }} />
      <AppStack.Screen name="UserDetail" component={UserDetailScreen} options={{ title: 'User detail' }} />
      <AppStack.Screen name="Profile" component={ProfileScreen} options={{ title: 'Profile' }} />
      <AppStack.Screen name="Settings" component={SettingsScreen} options={{ title: 'Settings' }} />
    </AppStack.Navigator>
  );
}
