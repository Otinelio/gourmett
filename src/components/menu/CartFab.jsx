import React from 'react';
import { ShoppingCart } from 'lucide-react';
import './CartFab.css';

export default function CartFab({ count, onClick }) {
  if (count === 0) return null;

  return (
    <button className="cart-fab" onClick={onClick}>
      <ShoppingCart size={22} color="#0D0D0D" />
      <span className="cart-badge">{count}</span>
    </button>
  );
}
