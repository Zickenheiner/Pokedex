import { useQuery } from '@tanstack/react-query';
import UserRepositoryImpl from '../../data/repositories/user.repository.impl';
import type { ApiError } from '@/core/errors/api.error';
import type { UserEntity } from '../entities/user.entity';

export const useGetMe = () => {
  const repository = new UserRepositoryImpl();

  return useQuery<UserEntity, ApiError>({
    queryKey: ['getMe'],
    queryFn: () => repository.getMe(),
    retry: false,
  });
};
