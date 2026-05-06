import React, { useState, useEffect } from 'react';
import { LogOut, Trash2, ChefHat, CheckCircle, Check, MessageSquare, Timer, UtensilsCrossed } from 'lucide-react';
import { ADMIN_PASSWORD, getOrders, updateOrderStatus, clearServedOrders, playOrderBeep, formatPrice } from '../data/defaultData';
import './CuisinePage.css';

export default function CuisinePage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState(false);
  const [orders, setOrders] = useState([]);
  const [currentTime, setCurrentTime] = useState(Date.now());

  useEffect(() => {
    const auth = localStorage.getItem('cuisineAuth');
    if (auth === 'true') setIsAuthenticated(true);

    const loadOrders = () => setOrders(getOrders());
    loadOrders();

    const handleStorage = (e) => {
      if (e.key === 'leGourmet_orders') {
        const newOrders = JSON.parse(e.newValue || '[]');
        const oldOrders = JSON.parse(e.oldValue || '[]');
        
        // Check for new pending orders to beep
        const hasNew = newOrders.some(o => o.status === 'pending' && !oldOrders.find(p => p.id === o.id));
        if (hasNew) playOrderBeep();
        
        setOrders(newOrders);
      }
    };

    window.addEventListener('storage', handleStorage);
    const interval = setInterval(() => setCurrentTime(Date.now()), 10000); // Update every 10s for timers
    
    return () => {
      window.removeEventListener('storage', handleStorage);
      clearInterval(interval);
    };
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      localStorage.setItem('cuisineAuth', 'true');
      setIsAuthenticated(true);
    } else {
      setLoginError(true);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('cuisineAuth');
    setIsAuthenticated(false);
  };

  const handleStatusChange = (id, status) => {
    updateOrderStatus(id, status);
    setOrders(getOrders());
  };

  const handleClear = () => {
    if (window.confirm('Effacer toutes les commandes servies ?')) {
      clearServedOrders();
      setOrders(getOrders());
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="cuisine-login-page">
        <div className="cuisine-login-card">
          <UtensilsCrossed size={48} color="#C9A84C" />
          <h1>Le Gourmet</h1>
          <p>Écran Cuisine</p>
          <form onSubmit={handleLogin}>
            <input 
              type="password" 
              placeholder="Mot de passe"
              value={password}
              onChange={e => setPassword(e.target.value)}
              autoFocus
            />
            {loginError && <p className="error">Incorrect</p>}
            <button type="submit">Accéder</button>
          </form>
        </div>
      </div>
    );
  }

  const columns = [
    { id: 'pending', label: 'En attente', color: 'var(--accent-gold)' },
    { id: 'preparing', label: 'En prépa.', color: 'var(--status-blue-text)' },
    { id: 'ready', label: 'Prêt', color: 'var(--status-green-text)' },
    { id: 'served', label: 'Servi', color: 'var(--status-gray-text)' },
  ];

  return (
    <div className="cuisine-page">
      <header className="cuisine-header">
        <div className="header-left">
          <UtensilsCrossed size={20} color="#C9A84C" />
          <span className="brand">Cuisine</span>
          <div className="live-indicator">
            <div className="pulse-dot" />
            <span>En direct</span>
          </div>
        </div>
        <div className="header-right">
          <button className="clear-btn" onClick={handleClear}>
            <Trash2 size={18} />
            Effacer servies
          </button>
          <button className="logout-btn-cuisine" onClick={handleLogout}>
            <LogOut size={18} />
          </button>
        </div>
      </header>

      <div className="cuisine-kanban">
        {columns.map(col => (
          <div key={col.id} className={`kanban-col ${col.id}`}>
            <div className="col-header" style={{ borderColor: col.color }}>
              <span className="col-label" style={{ color: col.color }}>{col.label}</span>
              <span className="col-count">{orders.filter(o => o.status === col.id).length}</span>
            </div>
            <div className="col-orders">
              {orders.filter(o => o.status === col.id).sort((a, b) => a.updatedAt - b.updatedAt).map(order => (
                <OrderCard 
                  key={order.id} 
                  order={order} 
                  currentTime={currentTime}
                  onStatusChange={handleStatusChange}
                />
              ))}
              {orders.filter(o => o.status === col.id).length === 0 && (
                <div className="empty-col">Aucune commande</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function OrderCard({ order, currentTime, onStatusChange }) {
  const elapsedMs = currentTime - order.createdAt;
  const mins = Math.floor(elapsedMs / 60000);
  const timerColor = mins < 10 ? '#22C55E' : mins < 20 ? '#F59E0B' : '#EF4444';

  const nextStatus = {
    'pending': 'preparing',
    'preparing': 'ready',
    'ready': 'served'
  };

  const actionLabels = {
    'pending': { label: 'Commencer', icon: <ChefHat size={16} />, class: 'btn-prep' },
    'preparing': { label: 'Prêt', icon: <CheckCircle size={16} />, class: 'btn-ready' },
    'ready': { label: 'Servi', icon: <Check size={16} />, class: 'btn-served' }
  };

  const action = actionLabels[order.status];

  return (
    <div className={`order-card status-${order.status} anim-fade-in`}>
      <div className="card-header">
        <span className="table-num">Table {order.tableNumber}</span>
        <div className="timer" style={{ color: timerColor }}>
          <Timer size={12} />
          <span>{mins}m</span>
        </div>
      </div>
      
      <div className="card-items">
        {order.items.map((item, i) => (
          <div key={i} className="item-row">
            <span className="item-qty">{item.qty}x</span>
            <span className="item-name">{item.name}</span>
          </div>
        ))}
      </div>

      {order.note && (
        <div className="card-note">
          <MessageSquare size={12} />
          <p>{order.note}</p>
        </div>
      )}

      <div className="card-footer">
        <span className="card-total">{formatPrice(order.total)}</span>
        {nextStatus[order.status] && (
          <button 
            className={`action-btn ${action.class}`}
            onClick={() => onStatusChange(order.id, nextStatus[order.status])}
          >
            {action.icon}
            {action.label}
          </button>
        )}
      </div>
    </div>
  );
}
