import { useState } from 'react';
import { cacheService } from '../services/cacheService';

export const useCache = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const clearAllCaches = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await cacheService.clearAllCaches();
      return result;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const clearCache = async (cacheName: string) => {
    setLoading(true);
    setError(null);
    try {
      const result = await cacheService.clearCache(cacheName);
      return result;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    clearAllCaches,
    clearCache
  };
};