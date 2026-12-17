import { createContext } from 'react';

import type { CartItem } from '../types';

export interface CartContextType {
  cartItems: CartItem[];
  updateQuantity: (id: number, quantity: number) => void;
  removeItem: (id: number) => void;
}

export const CartContext = createContext<
  CartContextType | undefined
>(undefined);
