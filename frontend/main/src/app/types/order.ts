export interface OrderDto {
    id: number;
    product_name: string;
    description: string;
    amount: number;
    settlement: boolean;
    message: string;
}

export interface SaveOrderDto {
    id: number
    product_name: string;
    product_type: string;
    description: string;
    settlement: boolean;
    amount: number;
}