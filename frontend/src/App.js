import React, { useEffect, useState } from 'react';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import './styles.css';

export default function App(){
  const [cart, setCart] = useState([]);
  return (
    <div style={{ padding: 20 }}>
      <h1>Simple E-Commerce Frontend</h1>
      <ProductList onAdd={p => setCart([...cart, p])} />
      <Cart items={cart} />
    </div>
  );
}
