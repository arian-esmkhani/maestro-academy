import { useState } from 'react';
import { authService } from '../services/authService';
import { AuthRequest, SaveUserDto } from '../types/auth';

export const useAuth = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = async (authRequest: AuthRequest) => {
    setLoading(true);
    setError(null);
    try {
      const result = await authService.login(authRequest);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const register = async (saveUserDto: SaveUserDto) => {
    setLoading(true);
    setError(null);
    try {
      const result = await authService.register(saveUserDto);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    login,
    register,
  };
};

