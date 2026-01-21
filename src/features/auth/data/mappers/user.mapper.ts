import type { UserEntity } from '../../domain/entities/user.entity';
import type { UserResponseDto } from '../dtos/user.dto';

class UserMapper {
  toEntity(dto: UserResponseDto): UserEntity {
    return {
      message: dto.message,
      user: {
        sub: dto.user.sub,
        username: dto.user.username,
        role: dto.user.role,
        iat: dto.user.iat,
        exp: dto.user.exp,
      },
    };
  }
}

export default UserMapper;
