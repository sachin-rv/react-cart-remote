import {
  subscribeToCartChanges,
} from '@shop/shared-contracts';

import { cartStore } from '../store';
import { setCartItems } from '../store/cartSlice';

export function initializeCartSync() {
  return subscribeToCartChanges((payload) => {
    cartStore.dispatch(
      setCartItems(payload.items)
    );
  });
}