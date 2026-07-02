import { SaveOrderDto } from './../types/order';
export const cardService = {
    async addToCart(saveOrderDto: SaveOrderDto) {
        const response = await fetch(`/api/cart/add`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(saveOrderDto),
        });
        if (response.status === 401 || (response.redirected && response.url.includes('http://localhost:3000/login'))) {
            throw new Error('UNAUTHORIZED');
        }
        if (!response.ok) throw new Error('Failed');
        return response.json() as Promise<string>;
    },

    async removeFromCart(productId: number) {
        const response = await fetch(`/api/cart/remove/${productId}`, {
            method: 'DELETE'
        });
        if (response.status === 401 || (response.redirected && response.url.includes('http://localhost:3000/login'))) {
            throw new Error('UNAUTHORIZED');
        }
        if (!response.ok) throw new Error('Failed');
        return response.json() as Promise<string>;
    },

    async getCart() {
        const response = await fetch(`/api/cart/user`, {
            method: 'GET'
        });
        if (response.status === 401 || (response.redirected && response.url.includes('http://localhost:3000/login'))) {
            throw new Error('UNAUTHORIZED');
        }
        if (!response.ok) throw new Error('Failed');
        return response.json() as Promise<string>;
    },

    async clearCart() {
        const response = await fetch(`/api/cart/clear`, {
            method: 'DELETE'
        });
        if (response.status === 401 || (response.redirected && response.url.includes('http://localhost:3000/login'))) {
            throw new Error('UNAUTHORIZED');
        }
        if (!response.ok) throw new Error('Failed');
        return response.json() as Promise<string>;
    },

    async updateAmount(productId: number, newAmount: number) {
        const params = new URLSearchParams({ newAmount: newAmount.toString() });
        const response = await fetch(`/api/cart/update/{productId}?${params}`, {
             method: 'PUT'
        });
        if (response.status === 401 || (response.redirected && response.url.includes('http://localhost:3000/login'))) {
            throw new Error('UNAUTHORIZED');
        }
        if (!response.ok) throw new Error('Failed');
        return response.json() as Promise<string>;
    },
}