import type { UserEntity } from '../entities/user.entity';

export interface UserRepository {
  getMe(): Promise<UserEntity>;
}
