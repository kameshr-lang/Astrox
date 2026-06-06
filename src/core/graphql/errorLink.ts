import { onError } from '@apollo/client/link/error';

export const errorLink = onError(({ graphQLErrors, networkError }) => {
  if (graphQLErrors) {
    graphQLErrors.forEach(({ message, path }) => {
      console.warn(`[GraphQL error]: ${message} at ${path}`);
    });
  }
  if (networkError) {
    console.warn(`[Network error]: ${networkError}`);
  }
});
