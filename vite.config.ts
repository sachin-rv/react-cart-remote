import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { federation } from '@module-federation/vite';

export default defineConfig({
  plugins: [
    react(),

    federation({
      name: 'cart',

      filename: 'remoteEntry.js',

      exposes: {
        './CartPage': './src/CartPage.tsx',
      },

      shared: {
        react: { singleton: true },
        'react-dom': { singleton: true },
        'react-redux': {
          singleton: true,
        },
        '@reduxjs/toolkit': {
          singleton: true,
        },
        '@shop/shared-state': {
          singleton: true,
        },
      },
    }),
  ],

  server: {
    port: 4004,
    strictPort: true,
    origin: 'http://localhost:4004',
  },

  build: {
    target: 'chrome89',
  },
});