import { ApolloClient, HttpLink, InMemoryCache, from } from '@apollo/client';
import Constants from 'expo-constants';
import { authLink } from './authLink';
import { errorLink } from './errorLink';

const httpLink = new HttpLink({
  uri: (Constants.expoConfig?.extra?.graphqlUrl as string) ?? 'http://localhost:4000/graphql',
});

export const apolloClient = new ApolloClient({
  link: from([errorLink, authLink, httpLink]),
  cache: new InMemoryCache(),
  defaultOptions: {
    watchQuery: { fetchPolicy: 'cache-and-network' },
    query: { fetchPolicy: 'cache-first' },
  },
});
