import { endpoints, methods, request } from '@/core/config/api';
import type { UserResponseDto } from '../dtos/user.dto';

class UserApi {
  constructor(private readonly userBaseUrl: string = endpoints.user) {}

  getMe(): Promise<UserResponseDto> {
    return request<UserResponseDto>({
      url: `${this.userBaseUrl}`,
      method: methods.GET,
      requireToken: true,
    });
  }
}

export default UserApi;
