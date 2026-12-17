
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { CartItem } from '../types';

export interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,

  reducers: {
    setCartItems: (
      state,
      action: PayloadAction<CartItem[]>
    ) => {
      state.items = action.payload;
    },

    updateQuantity: (
      state,
      action: PayloadAction<{
        id: number;
        change: number;
      }>
    ) => {
      const { id, change } = action.payload;

      const item = state.items.find(
        item => item.id === id
      );

      if (item) {
        item.quantity += change;
      }

      state.items = state.items.filter(
        item => item.quantity > 0
      );
    },

    removeItem: (
      state,
      action: PayloadAction<number>
    ) => {
      state.items = state.items.filter(
        item => item.id !== action.payload
      );
    },
  },
});

export const {
  setCartItems,
  updateQuantity,
  removeItem,
} = cartSlice.actions;

export default cartSlice.reducer;
