import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';
import { OrderProvider } from './OrderContext';

const rootElement = document.getElementById('root');
const root = createRoot(rootElement);

root.render(
  <OrderProvider>
    <App />
  </OrderProvider>
);
