import React, { useState } from 'react';
import { X, ShoppingCart, MessageCircle, ChefHat, Minus, Plus, Trash2 } from 'lucide-react';
import { formatPrice } from '../../data/defaultData';
import './CartDrawer.css';

export default function CartDrawer({ 
  isOpen, 
  onClose, 
  cart, 
  total, 
  onAdd, 
  onRemove, 
  onDelete, 
  scanMode, 
  tableNumber, 
  whatsapp,
  onSubmitOrder 
}) {
  const [note, setNote] = useState('');

  const handleWhatsAppOrder = () => {
    const itemsText = cart.map(i => `${i.qty}x ${i.name}`).join('\n');
    const tableInfo = scanMode ? ` — Table ${tableNumber}` : '';
    const noteInfo = note ? `\nRemarque : ${note}` : '';
    const message = `Commande Le Gourmet${tableInfo} :\n${itemsText}${noteInfo}\n\nTotal : ${formatPrice(total)}`;
    
    window.open(
      `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  const handleKitchenOrder = () => {
    onSubmitOrder(note);
    setNote('');
  };

  if (!isOpen) return null;

  return (
    <div className="cart-drawer-overlay" onClick={onClose}>
      <div className="cart-drawer" onClick={e => e.stopPropagation()}>
        <div className="drawer-header">
          <div className="header-title">
            <ShoppingCart size={20} strokeWidth={1.5} />
            <h2>Ma commande</h2>
          </div>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div className="drawer-content">
          {cart.length === 0 ? (
            <div className="empty-cart">
              <ShoppingCart size={56} className="empty-icon" />
              <p>Votre panier est vide</p>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cart.map(item => (
                  <div key={item.id} className="cart-item">
                    <div className="cart-item-info">
                      <span className="cart-item-name">{item.name}</span>
                      <span className="cart-item-price">{formatPrice(item.price * item.qty)}</span>
                    </div>
                    <div className="cart-item-actions">
                      <div className="qty-controls small">
                        <button onClick={() => onRemove(item.id)}><Minus size={14} /></button>
                        <span>{item.qty}</span>
                        <button onClick={() => onAdd(item)}><Plus size={14} /></button>
                      </div>
                      <button className="delete-btn" onClick={() => onDelete(item.id)}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="cart-note">
                <label>Remarques pour la cuisine</label>
                <textarea 
                  placeholder="Allergies, cuisson, préférences..." 
                  value={note}
                  onChange={e => setNote(e.target.value)}
                />
              </div>
            </>
          )}
        </div>

        {cart.length > 0 && (
          <div className="drawer-footer">
            <div className="total-row">
              <span>Total</span>
              <span className="total-price">{formatPrice(total)}</span>
            </div>

            {scanMode ? (
              <div className="scan-actions">
                <button className="btn-gold kitchen-btn" onClick={handleKitchenOrder}>
                  <ChefHat size={20} />
                  Envoyer en cuisine
                </button>
                <button className="btn-whatsapp-outline" onClick={handleWhatsAppOrder}>
                  <MessageCircle size={18} />
                  Commander aussi par WhatsApp
                </button>
              </div>
            ) : (
              <button className="btn-whatsapp" onClick={handleWhatsAppOrder}>
                <MessageCircle size={20} />
                Commander via WhatsApp
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
