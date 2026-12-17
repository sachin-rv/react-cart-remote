import {
  CART_EVENTS,
  notifyCartChanged,
} from '@shop/shared-contracts';
import type { AddToCartPayload } from '@shop/shared-contracts';

import { cartStore } from '../store';
import { addItem } from '../store/cartSlice';

function publishCartState() {
  const items = cartStore.getState().cart.items;
  const contractItems = items.map((item) => ({
    ...item,
    description: '',
    rating: 0,
    thumbnail: '',
  }));

  const totalItems = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalAmount = items.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  notifyCartChanged({
    items: contractItems,
    totalItems,
    totalAmount,
  });
}

export function initializeCartListeners() {

  const handleAddItem = (event: Event) => {
    const customEvent =
      event as CustomEvent<AddToCartPayload>;

    cartStore.dispatch(
      addItem(customEvent.detail.item)
    );

    publishCartState();
  };

  window.addEventListener(
    CART_EVENTS.ADD_ITEM,
    handleAddItem
  );

  return () => {
    window.removeEventListener(
      CART_EVENTS.ADD_ITEM,
      handleAddItem
    );
  };
}