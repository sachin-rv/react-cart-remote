import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface CartItem {
  id: number;
  title: string;
  price: number;
  quantity: number;
}

interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    setCartItems(
      state,
      action: PayloadAction<CartItem[]>
    ) {
      state.items = action.payload;
    },

    addItem(
      state,
      action: PayloadAction<CartItem>
    ) {
      const existing = state.items.find(
        item => item.id === action.payload.id
      );

      if (existing) {
        existing.quantity += action.payload.quantity;
      } else {
        state.items.push(action.payload);
      }
    },

    removeItem(state, action: PayloadAction<number>) {
      state.items = state.items.filter(
        item => item.id !== action.payload
      );
    },

    updateQuantity(
      state,
      action: PayloadAction<{
        id: number;
        quantity: number;
      }>
    ) {
      const item = state.items.find(
        item => item.id === action.payload.id
      );

      if (item) {
        item.quantity = action.payload.quantity;
      }
    },
  },
});

export const {
  setCartItems,
  addItem,
  removeItem,
  updateQuantity,
} = cartSlice.actions;

export default cartSlice.reducer;