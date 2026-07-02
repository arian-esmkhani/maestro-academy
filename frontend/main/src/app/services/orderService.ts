import { ApiResponse } from "../types/api";
import { OrderDto, SaveOrderDto } from "../types/order";

export const orderService = {
    async findAllOrders(page: number) {
        const response = await fetch(`/api/order/${page}`, {
            credentials: 'include',
        });
        if (response.status === 401 || (response.redirected && response.url.includes('http://localhost:3000/login'))) {
            throw new Error('UNAUTHORIZED');
        }
        if (!response.ok) throw new Error('Failed to fetch Orders');
        return response.json() as Promise<ApiResponse<OrderDto[]>>;
    },

    async deleteOrder(orderId: number) {
        const response = await fetch(`/api/order/${orderId}`);
        if (response.status === 401 || (response.redirected && response.url.includes('http://localhost:3000/login'))) {
            throw new Error('UNAUTHORIZED');
        }
        if (!response.ok) throw new Error('Failed to delete Order');
        return response.json() as Promise<ApiResponse<void>>;
    },

    async saveOrder(saveOrderDto: SaveOrderDto) {
        const response = await fetch(`/api/order/save` , {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                },
            body: JSON.stringify(saveOrderDto),
        });
        if (response.status === 401 || (response.redirected && response.url.includes('http://localhost:3000/login'))) {
            throw new Error('UNAUTHORIZED');
        }
        if (!response.ok) throw new Error('Failed to save Order');
        return response.json() as Promise<ApiResponse<void>>;
    },

    async saveOrders(saveOrderDto: SaveOrderDto[]) {
        const response = await fetch(`/api/order/save/bulk` , {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(saveOrderDto),
        });
        if (response.status === 401 || (response.redirected && response.url.includes('http://localhost:3000/login'))) {
            throw new Error('UNAUTHORIZED');
        }
        if (!response.ok) throw new Error('Failed to save Orders');
        return response.json() as Promise<ApiResponse<void>>;
        },
    
}