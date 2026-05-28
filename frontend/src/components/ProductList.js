import React, { useEffect, useState } from 'react';
import { fetchProducts } from '../api';

const PLACEHOLDER = 'https://via.placeholder.com/300x200?text=No+Image';

export default function ProductList({ onAdd }){
  const [products, setProducts] = useState([]);
  useEffect(()=>{ fetchProducts().then(setProducts).catch(console.error); },[]);
  return (
    <div>
      <h2>Products</h2>
      <div className="product-grid">
        {products.map(p => (
          <div className="product-card" key={p._id}>
            <button className="image-btn" onClick={()=>onAdd({ productId: p._id, quantity: 1 })} aria-label={`Add ${p.name} to cart`}>
              <img src={(p.images && p.images[0]) || PLACEHOLDER} alt={p.name} className="product-image" />
            </button>
            <div className="product-body">
              <h4 className="product-title">{p.name}</h4>
              <div className="product-price">${p.price}</div>
              <button className="btn btn-primary" onClick={()=>onAdd({ productId: p._id, quantity: 1 })}>Add to cart</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
