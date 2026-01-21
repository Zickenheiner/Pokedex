import { useMutation } from '@tanstack/react-query';
import AuthRepositoryImpl from '../../data/repositories/auth.repository.impl';
import type { ApiError } from '@/core/errors/api.error';
import type { AuthRequestDto } from '../../data/dtos/auth.dto';
import { useNavigate } from 'react-router-dom';
import routes from '@/core/constants/routes';

export const useLogin = () => {
  const repository = new AuthRepositoryImpl();
  const navigate = useNavigate();

  return useMutation<void, ApiError, AuthRequestDto>({
    mutationFn: (payload) => repository.login(payload),
    onSuccess: () => navigate(routes.home),
  });
};
