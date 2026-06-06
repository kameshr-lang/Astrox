import { User } from '../models/User';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResult {
  user: User;
  token: string;
}

export interface AuthRepository {
  login(credentials: LoginCredentials): Promise<LoginResult>;
}
