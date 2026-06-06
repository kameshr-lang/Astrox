import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import { AuthNavigator } from '../../features/auth/presentation/navigation/AuthNavigator';
import { selectIsAuthenticated } from '../../features/auth/state/selectors';
import { useAppSelector } from '../store/hooks';

export const RootNavigator: React.FC = () => {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);

  return (
    <NavigationContainer>
      {isAuthenticated ? (
        // Home navigator will be wired here once built
        null
      ) : (
        <AuthNavigator />
      )}
    </NavigationContainer>
  );
};
