export interface UserRequestDto {
  // Define the properties of the UserRequestDto here
}

export interface UserResponseDto {
  message: string;
  user: {
    sub: number;
    username: string;
    role: string;
    iat: number;
    exp: number;
  };
}
