import React from 'react';
import ReactDOM from 'react-dom/client';

import CartPage from './CartPage';

import './CartPage.scss';

ReactDOM.createRoot(
  document.getElementById('root')!
).render(
  <React.StrictMode>
    <CartPage />
  </React.StrictMode>
);