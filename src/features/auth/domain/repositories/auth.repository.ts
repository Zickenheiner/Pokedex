import type { AuthRequestDto } from '../../data/dtos/auth.dto';

export interface AuthRepository {
  login(payload: AuthRequestDto): Promise<void>;
}
