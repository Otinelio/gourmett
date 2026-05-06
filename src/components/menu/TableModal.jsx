import React, { useState } from 'react';
import { Hash } from 'lucide-react';
import './TableModal.css';

export default function TableModal({ onSubmit }) {
  const [value, setValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (value.trim()) {
      onSubmit(value.trim());
    }
  };

  return (
    <div className="table-modal-overlay">
      <div className="table-modal anim-scale-in">
        <Hash size={40} strokeWidth={1.5} color="#C9A84C" className="modal-icon" />
        <h2 className="modal-title">Votre numéro de table ?</h2>
        <p className="modal-subtitle">Entrez le numéro inscrit sur votre table</p>
        
        <form onSubmit={handleSubmit}>
          <input 
            type="text" 
            placeholder="ex : 12"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            autoFocus
            required
            className="table-input"
          />
          <button type="submit" className="btn-gold confirm-btn">
            Confirmer
          </button>
        </form>
      </div>
    </div>
  );
}
