export interface ProductsDto {
  id: number;
  name: string; // instruments_name or book_name
  data: string; // instrument_mark or instruments_name
  dataTow: string; // instrument_country or author_name
  description: string;
  image_url: string;
  price: number;
  new_price: number;
}

export interface CartProduct extends ProductsDto {
  id: number;
  type: 'instrument' | 'book';
  category: string;
  imageId: string;
}

export interface ProductCardProps {
  product: CartProduct;
}