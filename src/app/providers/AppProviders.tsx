import { ApolloProvider } from '@apollo/client/react';
import React from 'react';
import { Provider } from 'react-redux';
import { apolloClient } from '../../core/graphql/apolloClient';
import { store } from '../store/store';

interface AppProvidersProps {
  children: React.ReactNode;
}

export const AppProviders: React.FC<AppProvidersProps> = ({ children }) => (
  <Provider store={store}>
    <ApolloProvider client={apolloClient}>{children}</ApolloProvider>
  </Provider>
);
