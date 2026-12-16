export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  rating: number;
  thumbnail: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface CartItem {
  id: number;
  title: string;
  description: string;
  price: number;
  rating: number;
  thumbnail: string;
  quantity: number;
}