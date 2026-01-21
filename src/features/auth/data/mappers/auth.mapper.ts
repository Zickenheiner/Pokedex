import type { AuthEntity } from '../../domain/entities/auth.entity';
import type { AuthResponseDto } from '../dtos/auth.dto';

class AuthMapper {
  toEntity(dto: AuthResponseDto): AuthEntity {
    return {
      access_token: dto.token,
    };
  }
}

export default AuthMapper;
