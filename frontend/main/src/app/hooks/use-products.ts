import { useState } from 'react';
import { productService } from '../services/productService';
import type { ProductsDto } from '../types/products';

export const useProducts = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [products, setProducts] = useState<ProductsDto[]>([]);
  const [totalCount, setTotalCount] = useState(0);

  const getProductsWithFilter = async (
    type: string,
    name: string = 'all',
    lowPrice: number = 0,
    maxPrice: number = 1000,
    page: number = 1,
    search?: string
  ) => {
    setLoading(true);
    setError(null);
    try {
      const result = await productService.getProductWithFilter(
        type,
        name,
        lowPrice,
        maxPrice,
        page,
        search
      );
      if (!result.success) throw new Error(result.message);
      
      setProducts(result.data || []);
      setTotalCount(result.data?.length || 0);
      return result.data;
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
    products,
    totalCount,
    getProductsWithFilter
  };
};