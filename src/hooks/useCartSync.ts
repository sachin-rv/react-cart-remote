import { useEffect } from 'react';

import { useAppDispatch } from '../store/hooks';
import { setCartItems } from '../store/cartSlice';

import {
  getCart,
  CART_EVENT,
} from '../shared/cart-storage';

const useCartSync = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    // Load existing cart data when Cart MFE starts.
    dispatch(setCartItems(getCart()));

    // Listen for updates from other MFEs.
    const handleCartUpdate = () => {
      dispatch(setCartItems(getCart()));
    };

    window.addEventListener(
      CART_EVENT,
      handleCartUpdate
    );

    return () => {
      window.removeEventListener(
        CART_EVENT,
        handleCartUpdate
      );
    };
  }, [dispatch]);
};

export default useCartSync;