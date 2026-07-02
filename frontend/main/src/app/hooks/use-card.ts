import { useState } from 'react';
import { cardService } from '../services/cardService';
import type { SaveOrderDto } from '../types/order';
import { useRouter } from 'next/navigation';

export const useCart = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const handleAuthError = () => {
    router.push('http://localhost:3000/login');
    return false;
  };

  const addToCart = async (saveOrderDto: SaveOrderDto) => {
    setLoading(true);
    setError(null);
    try {
      const result = await cardService.addToCart(saveOrderDto);
      return result;
    } catch (err) {
      if (err instanceof Error && err.message === 'UNAUTHORIZED') {
        return handleAuthError();
      }
      setError(err instanceof Error ? err.message : 'An error occurred');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const removeFromCart = async (productId: number) => {
    setLoading(true);
    setError(null);
    try {
      const result = await cardService.removeFromCart(productId);
      return result;
    } catch (err) {
      if (err instanceof Error && err.message === 'UNAUTHORIZED') {
        return handleAuthError();
      }
      setError(err instanceof Error ? err.message : 'An error occurred');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const getCart = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await cardService.getCart();
      return result;
    } catch (err) {
      if (err instanceof Error && err.message === 'UNAUTHORIZED') {
        return handleAuthError();
      }
      setError(err instanceof Error ? err.message : 'An error occurred');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const clearCart = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await cardService.clearCart();
      return result;
    } catch (err) {
      if (err instanceof Error && err.message === 'UNAUTHORIZED') {
        return handleAuthError();
      }
      setError(err instanceof Error ? err.message : 'An error occurred');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const updateAmount = async (productId: number, newAmount: number) => {
    setLoading(true);
    setError(null);
    try {
      const result = await cardService.updateAmount(productId, newAmount);
      return result;
    } catch (err) {
      if (err instanceof Error && err.message === 'UNAUTHORIZED') {
        return handleAuthError();
      }
      setError(err instanceof Error ? err.message : 'An error occurred');
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    addToCart,
    removeFromCart,
    getCart,
    clearCart,
    updateAmount
  };
};