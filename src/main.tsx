import React from 'react';
import ReactDOM from 'react-dom/client';

import './CartPage.scss';
import CartApp from './CartApp';

ReactDOM.createRoot(
  document.getElementById('root')!
).render(
  <React.StrictMode>
    <CartApp />
  </React.StrictMode>
);