import {
  Button,
  Card,
} from '@shop/shared-ui';

import '@shop/shared-ui/style.css';
import './CartPage.scss';

import {
  useAppDispatch,
  useAppSelector,
} from './store/hooks';

import {
  setCartItems,
} from './store/cartSlice';

import type { CartItem } from './types';

import {
  saveCart
} from './shared/cart-storage';

import useCartSync from './hooks/useCartSync';


const CartPage = () => {
  const dispatch = useAppDispatch();

  // Read cart items from Redux
  const items = useAppSelector(
    state => state.cart.items
  );

  // Synchronize with other MFEs
  useCartSync();

  const updateCart = (updatedItems: CartItem[]) => {
    dispatch(setCartItems(updatedItems));
    saveCart(updatedItems);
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
  };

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
                      updateQuantity(item.id, -1)
                    }
                  >
                    -
                  </Button>

                  <span>{item.quantity}</span>

                  <Button
                    variant="secondary"
                    size="small"
                    onClick={() =>
                      updateQuantity(item.id, 1)
                    }
                  >
                    +
                  </Button>

                  <Button
                    variant="danger"
                    size="small"
                    onClick={() =>
                      removeItem(item.id)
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
