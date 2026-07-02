import { ApiResponse } from "../types/api";
import { ProductsDto } from "../types/products";

export const productService = {
    async getProductWithFilter(type: string, name: string, lowPrice: number,
        maxPrice: number, page: number, search?: string) {
        const url = `/api/product/${type}/${name}/${lowPrice}/${maxPrice}/${page}${
            search ? `?${encodeURIComponent(search)}` : ''
        }`;
        
        const response = await fetch(url);
        if (!response.ok) throw new Error('Failed to fetch products');
        return response.json() as Promise<ApiResponse<ProductsDto[]>>;
    }
}