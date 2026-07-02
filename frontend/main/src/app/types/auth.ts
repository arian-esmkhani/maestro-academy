export interface AuthRequest {
  username: string;
  password: string;
  rememberMe: boolean;
}

export interface SaveUserDto {
  username: string;
  password: string;
  email: string;
}

export interface UserDto {
  username: string;
}

export interface AuthResponse {
  message: string;
  data: UserDto | null;
}

