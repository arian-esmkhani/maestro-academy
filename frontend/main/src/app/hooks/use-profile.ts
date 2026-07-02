import { useState } from 'react';
import { profileService } from '../services/profileService';
import { SaveProfileDto } from '../types/profile';

export const useProfile = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const findProfileById = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await profileService.findProfileById();
      if (!result.success) throw new Error(result.message);
      return result.data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const saveProfile = async (saveProfileDto: SaveProfileDto) => {
    setLoading(true);
    setError(null);
    try {
      const result = await profileService.saveProfile(saveProfileDto);
      if (!result.success) throw new Error(result.message);
      return result;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const existedProfile = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await profileService.existedProfile();
      return result;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    findProfileById,
    saveProfile,
    existedProfile
  };
}