import type { UserRepository } from '../../domain/repositories/user.repository';
import type { UserEntity } from '../../domain/entities/user.entity';
import UserApi from '../datasources/user.api';
import UserMapper from '../mappers/user.mapper';

class UserRepositoryImpl implements UserRepository {
  constructor(
    private readonly userApi: UserApi = new UserApi(),
    private readonly userMapper: UserMapper = new UserMapper(),
  ) {}

  async getMe(): Promise<UserEntity> {
    const dto = await this.userApi.getMe();
    const entity = this.userMapper.toEntity(dto);
    return entity;
  }
}

export default UserRepositoryImpl;
