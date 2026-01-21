import { endpoints, methods, request } from '@/core/config/api';
import type { AuthRequestDto, AuthResponseDto } from '../dtos/auth.dto';

class AuthApi {
  constructor(private readonly authBaseUrl: string = endpoints.auth) {}

  login(payload: AuthRequestDto): Promise<AuthResponseDto> {
    return request<AuthResponseDto>({
      url: `${this.authBaseUrl}`,
      method: methods.POST,
      data: payload,
    });
  }
}

export default AuthApi;
