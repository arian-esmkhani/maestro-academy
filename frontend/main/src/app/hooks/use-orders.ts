import { useState } from 'react';
import { orderService } from '../services/orderService';
import { SaveOrderDto } from '../types/order';
import { useRouter } from 'next/navigation';

export const useOrders = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const handleAuthError = () => {
    router.push('http://localhost:3000/login');
    return false;
  };

  const findAllOrders = async (page: number = 1) => {
    setLoading(true);
    setError(null);
    try {
      const result = await orderService.findAllOrders(page);
      if (!result.success) throw new Error(result.message);
      return result.data || [];
    } catch (err) {
      if (err instanceof Error && err.message === 'UNAUTHORIZED') {
        return handleAuthError();
      }
      setError(err instanceof Error ? err.message : 'An error occurred');
      return [];
    } finally {
      setLoading(false);
    }
  };

  const saveOrder = async (saveOrderDto: SaveOrderDto) => {
    setLoading(true);
    setError(null);
    try {
      const result = await orderService.saveOrder(saveOrderDto);
      if (!result.success) throw new Error(result.message);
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

  const saveOrders = async (saveOrderDto: SaveOrderDto[]) => {
    setLoading(true);
    setError(null);
    try {
      const result = await orderService.saveOrders(saveOrderDto);
      if (!result.success) throw new Error(result.message);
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

  const deleteOrder = async (orderId: number) => {
    setLoading(true);
    setError(null);
    try {
      const result = await orderService.deleteOrder(orderId);
      if (!result.success) throw new Error(result.message);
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
    findAllOrders,
    saveOrder,
    saveOrders,
    deleteOrder
  };
}
