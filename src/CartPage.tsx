
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  updateQuantity,
  removeFromCart,
} from '@shop/shared-state';

import type { RootState } from '@shop/shared-state';

import {
  Button,
  Card,
} from '@shop/shared-ui';

import '@shop/shared-ui/style.css';
import './CartPage.scss';

/* import type { CartItem } from './types';

import {
  getCartItems,
  saveCartItems,
  CART_UPDATED_EVENT,
} from './cart-storage'; */

const CartPage = () => {

  const dispatch = useDispatch();

  const items = useSelector(
    (state: RootState) => state.cart.items
  );

  useEffect(() => {
    /* const handleCartUpdate = () => {
      setItems(getCartItems());
    };

    window.addEventListener(
      CART_UPDATED_EVENT,
      handleCartUpdate
    );

    return () => {
      window.removeEventListener(
        CART_UPDATED_EVENT,
        handleCartUpdate
      );
    }; */
  }, []);

  /* const updateCart = (updatedItems: CartItem[]) => {
    setItems(updatedItems);
    saveCartItems(updatedItems);
  };

  const updateQuantity = (
    id: number,
    change: number
  ) => {
    const updatedItems = items
      .map(item =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + change,
            }
          : item
      )
      .filter(item => item.quantity > 0);

    updateCart(updatedItems);
  };

  const removeItem = (id: number) => {
    updateCart(
      items.filter(item => item.id !== id)
    );
  }; */

  const subtotal = items.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  const totalItems = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  if (items.length === 0) {
    return (
      <div className="cart-empty">
        <h2>Your cart is empty</h2>
        <p>Add some products to get started.</p>
      </div>
    );
  }

  return (
    <section className="cart-page">

      <h1>Shopping Cart</h1>

      <div className="cart-layout">

        <div className="cart-items">

          {items.map(item => (
            <Card
              key={item.id}
              className="cart-item"
            >

              <img
                src={item.thumbnail}
                alt={item.title}
              />

              <div className="cart-item__details">

                <h3>{item.title}</h3>

                <p>${item.price.toFixed(2)}</p>

                <div className="cart-item__actions">

                  <Button
                    variant="secondary"
                    size="small"
                    onClick={() =>
                      dispatch(updateQuantity({
                        id: item.id,
                        quantity: item.quantity - 1,
                      }))
                    }
                  >
                    -
                  </Button>

                  <span>{item.quantity}</span>

                  <Button
                    variant="secondary"
                    size="small"
                    onClick={() =>
                      dispatch(updateQuantity({
                        id: item.id,
                        quantity: item.quantity + 1,
                      }))
                    }
                  >
                    +
                  </Button>

                  <Button
                    variant="danger"
                    size="small"
                    onClick={() =>
                      dispatch(removeFromCart(item.id))
                    }
                  >
                    Remove
                  </Button>

                </div>

              </div>

              <strong>
                ${(item.price * item.quantity).toFixed(2)}
              </strong>

            </Card>
          ))}

        </div>

        <Card className="cart-summary">

          <h2>Order Summary</h2>

          <div className="cart-summary__row">
            <span>Total Items</span>
            <strong>{totalItems}</strong>
          </div>

          <div className="cart-summary__row">
            <span>Subtotal</span>
            <strong>${subtotal.toFixed(2)}</strong>
          </div>

          <div className="cart-summary__total">
            <span>Total</span>
            <strong>${subtotal.toFixed(2)}</strong>
          </div>

          <Button
            className="cart-summary__checkout"
            onClick={() => {
              window.location.href = '/checkout';
            }}
          >
            Proceed to Checkout
          </Button>

        </Card>

      </div>

    </section>
  );
};

export default CartPage;
