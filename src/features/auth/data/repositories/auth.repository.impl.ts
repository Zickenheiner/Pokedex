import type { AuthRepository } from '../../domain/repositories/auth.repository';
import AuthApi from '../datasources/auth.api';
import AuthMapper from '../mappers/auth.mapper';
import type { AuthRequestDto } from '../dtos/auth.dto';
import AuthLocalService from '../datasources/auth.local';

class AuthRepositoryImpl implements AuthRepository {
  constructor(
    private readonly authApi: AuthApi = new AuthApi(),
    private readonly authMapper: AuthMapper = new AuthMapper(),
  ) {}

  async login(payload: AuthRequestDto): Promise<void> {
    const authLocal = new AuthLocalService();
    const dto = await this.authApi.login(payload);
    const entity = this.authMapper.toEntity(dto);
    authLocal.setAccessToken(entity.access_token);
  }
}

export default AuthRepositoryImpl;
