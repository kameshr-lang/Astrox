import { LoginResult } from '../../domain/repository/AuthRepository';

interface LoginDTO {
  login: {
    token: string;
    user: {
      id: string;
      name: string;
      email: string;
      role: string;
    };
  };
}

export class AuthMapper {
  static toDomain(dto: LoginDTO): LoginResult {
    return {
      token: dto.login.token,
      user: {
        id: dto.login.user.id,
        name: dto.login.user.name,
        email: dto.login.user.email,
        role: dto.login.user.role as 'customer' | 'astrologer',
      },
    };
  }
}
