import React, { useState, useEffect } from 'react';
import { Loader2, ChefHat, Bell, CheckCircle } from 'lucide-react';
import { getOrders, playClientBeep } from '../../data/defaultData';
import './OrderTracker.css';

export default function OrderTracker() {
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const checkOrder = () => {
      const lastOrderId = localStorage.getItem('lastOrderId');
      if (!lastOrderId) return;

      const orders = getOrders();
      const foundOrder = orders.find(o => o.id === lastOrderId);
      
      if (foundOrder) {
        // If status changed to ready, play beep
        if (order && order.status !== 'ready' && foundOrder.status === 'ready') {
          playClientBeep();
        }
        setOrder(foundOrder);
      }
    };

    checkOrder();

    const handleStorage = (e) => {
      if (e.key === 'leGourmet_orders') {
        checkOrder();
      }
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [order]);

  if (!order) return null;

  // Hide if served for more than 10 mins
  if (order.status === 'served' && Date.now() - order.updatedAt > 600000) {
    return null;
  }

  const getStatusConfig = () => {
    switch (order.status) {
      case 'pending':
        return { 
          icon: <Loader2 className="animate-spin" />, 
          label: 'Commande reçue', 
          color: 'var(--accent-gold)' 
        };
      case 'preparing':
        return { 
          icon: <ChefHat className="animate-pulse" />, 
          label: 'En cours de préparation', 
          color: 'var(--status-blue-text)' 
        };
      case 'ready':
        return { 
          icon: <Bell className="animate-bounce" />, 
          label: 'Votre commande est prête !', 
          color: 'var(--status-green-text)' 
        };
      case 'served':
        return { 
          icon: <CheckCircle />, 
          label: 'Bonne dégustation !', 
          color: 'var(--text-muted)' 
        };
      default:
        return null;
    }
  };

  const config = getStatusConfig();
  if (!config) return null;

  return (
    <div className="order-tracker" style={{ borderTopColor: `${config.color}30` }}>
      <div className="tracker-content">
        <div className="tracker-status-icon" style={{ color: config.color }}>
          {config.icon}
        </div>
        <div className="tracker-text">
          <span className="tracker-table">Table {order.tableNumber}</span>
          <span className="tracker-label" style={{ color: config.color }}>{config.label}</span>
        </div>
      </div>
    </div>
  );
}
