import React from 'react';
import { Plus, Minus } from 'lucide-react';
import { formatPrice } from '../../data/defaultData';
import './MenuItemCard.css';

export default function MenuItemCard({ item, qty, onAdd, onRemove }) {
  return (
    <div className="menu-item-card">
      <div className="item-image-wrapper">
        <img 
          src={item.imageUrl || `https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80`} 
          alt={item.name} 
          className="item-img img-treatment"
        />
      </div>
      <div className="item-content">
        <div className="item-header">
          <h3 className="dish-name">{item.name}</h3>
          <span className="price">{formatPrice(item.price)}</span>
        </div>
        <p className="item-description">{item.description}</p>
        
        <div className="item-actions">
          {qty > 0 ? (
            <div className="qty-controls">
              <button className="qty-btn" onClick={onRemove}>
                <Minus size={16} strokeWidth={2} />
              </button>
              <span className="qty-count">{qty}</span>
              <button className="qty-btn" onClick={onAdd}>
                <Plus size={16} strokeWidth={2} />
              </button>
            </div>
          ) : (
            <button className="add-btn" onClick={onAdd}>
              <Plus size={20} strokeWidth={2} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
