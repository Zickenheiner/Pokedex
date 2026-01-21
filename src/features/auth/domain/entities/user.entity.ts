export interface UserEntity {
  message: string;
  user: {
    sub: number;
    username: string;
    role: string;
    iat: number;
    exp: number;
  };
}
