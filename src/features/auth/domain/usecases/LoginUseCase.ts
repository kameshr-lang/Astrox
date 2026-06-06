import {
  AuthRepository,
  LoginCredentials,
  LoginResult,
} from '../repository/AuthRepository';

export class LoginUseCase {
  constructor(private readonly repository: AuthRepository) {}

  execute(credentials: LoginCredentials): Promise<LoginResult> {
    return this.repository.login(credentials);
  }
}
