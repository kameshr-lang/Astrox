import { apolloClient } from '../../../../core/graphql/apolloClient';
import {
  AuthRepository,
  LoginCredentials,
  LoginResult,
} from '../../domain/repository/AuthRepository';
import { LOGIN_MUTATION } from '../graphql/mutations';
import { AuthMapper } from '../mapper/AuthMapper';

export class AuthRepositoryImpl implements AuthRepository {
  async login(credentials: LoginCredentials): Promise<LoginResult> {
    const { data } = await apolloClient.mutate({
      mutation: LOGIN_MUTATION,
      variables: {
        email: credentials.email,
        password: credentials.password,
      },
    });

    if (!data) {
      throw new Error('Login failed. Please try again.');
    }

    return AuthMapper.toDomain(data);
  }
}
