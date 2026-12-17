import { useState } from 'react';
import type { ReactNode } from 'react';

import { getCart, saveCart } from '../services/cartStorage';
import { CartContext } from './CartContext';

export const CartProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [cartItems, setCartItems] = useState(getCart);

  const updateQuantity = (id: number, quantity: number) => {
    const updatedItems = cartItems
      .map(item =>
        item.id === id
          ? { ...item, quantity }
          : item
      )
      .filter(item => item.quantity > 0);

    setCartItems(updatedItems);
    saveCart(updatedItems);
  };

  const removeItem = (id: number) => {
    const updatedItems = cartItems.filter(
      item => item.id !== id
    );

    setCartItems(updatedItems);
    saveCart(updatedItems);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        updateQuantity,
        removeItem,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
