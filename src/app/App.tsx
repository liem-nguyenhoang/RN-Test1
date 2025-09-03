import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import RootNavigator from '@/common/navigation/RootNavigator';
import ErrorBoundary from '@/common/components/ErrorBoundary';
import '@/common/services/i18n'; // initialize i18n

export default function App() {
  return (
    <ErrorBoundary>
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </ErrorBoundary>
  );
}
