import { ApolloLink } from '@apollo/client';
import { Storage } from '../storage/storage';

export const authLink = new ApolloLink((operation, forward) => {
  const token = Storage.getAccessToken();
  operation.setContext(({ headers = {} }: { headers: Record<string, string> }) => ({
    headers: {
      ...headers,
      ...(token ? { authorization: `Bearer ${token}` } : {}),
    },
  }));
  return forward(operation);
});
