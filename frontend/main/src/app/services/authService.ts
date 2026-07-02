import { ApiResponse } from "../types/api";
import { AuthRequest, AuthResponse, SaveUserDto } from "../types/auth";

export const authService = {
  async login(authRequest: AuthRequest) {
    const response = await fetch(`/api/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(authRequest),
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Login failed');
    }
    
    return data as AuthResponse;
  },

  async register(saveUserDto: SaveUserDto) {
    const response = await fetch(`/api/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(saveUserDto),
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      const errorMessage = data.message || 'Registration failed';
      throw new Error(errorMessage);
    }
    
    return data as ApiResponse<void>;
  },
};

