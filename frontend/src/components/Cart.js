import React from 'react';

export default function Cart({ items }){
  const total = items.reduce((s,i)=>s + (i.price || 0) * (i.quantity||1),0);
  return (
    <div style={{ marginTop: 20 }}>
      <h3>Cart</h3>
      <div>{items.length} items</div>
      <div>Total: ${total.toFixed(2)}</div>
    </div>
  );
}
