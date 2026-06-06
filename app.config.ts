import { ExpoConfig, ConfigContext } from 'expo/config';

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  extra: {
    graphqlUrl: process.env.GRAPHQL_URL ?? 'http://localhost:4000/graphql',
  },
});
