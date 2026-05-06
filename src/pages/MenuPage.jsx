import { useState, useEffect } from 'react';
import { getRestaurantData, getCart, saveCart, submitOrder, formatPrice } from '../data/defaultData';
import CategoryNav from '../components/menu/CategoryNav';
import MenuItemCard from '../components/menu/MenuItemCard';
import CartFab from '../components/menu/CartFab';
import CartDrawer from '../components/menu/CartDrawer';
import TableModal from '../components/menu/TableModal';
import OrderTracker from '../components/menu/OrderTracker';
import './MenuPage.css';

export default function MenuPage({ scanMode }) {
  const [data, setData] = useState({ categories: [], items: [], restaurant: {} });
  const [cart, setCartState] = useState([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [tableNumber, setTableNumber] = useState('');
  const [needsTable, setNeedsTable] = useState(scanMode);
  const [hasSubmittedOrder, setHasSubmittedOrder] = useState(false);

  useEffect(() => {
    setData(getRestaurantData());
    setCartState(getCart());

    if (scanMode) {
      const storedTable = localStorage.getItem('tableNumber');
      if (storedTable) {
        setTableNumber(storedTable);
        setNeedsTable(false);
      }

      const lastOrder = localStorage.getItem('lastOrderId');
      if (lastOrder) setHasSubmittedOrder(true);
    }
  }, [scanMode]);

  const updateCart = (newCart) => {
    setCartState(newCart);
    saveCart(newCart);
  };

  const handleAdd = (item) => {
    const existing = cart.find(c => c.id === item.id);
    if (existing) {
      updateCart(cart.map(c => c.id === item.id ? { ...c, qty: c.qty + 1 } : c));
    } else {
      updateCart([...cart, { ...item, qty: 1 }]);
    }
  };

  const handleRemove = (itemId) => {
    const existing = cart.find(c => c.id === itemId);
    if (existing.qty > 1) {
      updateCart(cart.map(c => c.id === itemId ? { ...c, qty: c.qty - 1 } : c));
    } else {
      updateCart(cart.filter(c => c.id !== itemId));
    }
  };

  const handleDelete = (itemId) => {
    updateCart(cart.filter(c => c.id !== itemId));
  };

  const handleTableSubmit = (num) => {
    localStorage.setItem('tableNumber', num);
    setTableNumber(num);
    setNeedsTable(false);
  };

  const handleSubmitOrder = (note) => {
    submitOrder(cart, note, tableNumber);
    updateCart([]);
    setIsDrawerOpen(false);
    setHasSubmittedOrder(true);
  };

  // Group items by category
  const categoriesWithItems = data.categories.map(cat => ({
    ...cat,
    items: data.items.filter(i => i.categoryId === cat.id && i.available).sort((a, b) => a.order - b.order)
  })).filter(cat => cat.items.length > 0).sort((a, b) => a.order - b.order);

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="menu-page">
      <div className="menu-header">
        <h1 className="section-title">La Carte</h1>
        <p className="menu-subtitle">Explorez nos créations gastronomiques</p>
      </div>

      <CategoryNav categories={categoriesWithItems} />

      <div className="menu-content">
        {categoriesWithItems.map(category => (
          <section key={category.id} id={`cat-${category.id}`} className="menu-category">
            <h2 className="category-title">{category.name}</h2>
            <div className="menu-grid">
              {category.items.map(item => {
                const cartItem = cart.find(c => c.id === item.id);
                return (
                  <MenuItemCard
                    key={item.id}
                    item={item}
                    qty={cartItem?.qty || 0}
                    onAdd={() => handleAdd(item)}
                    onRemove={() => handleRemove(item.id)}
                  />
                );
              })}
            </div>
          </section>
        ))}
      </div>

      <CartFab count={cartCount} onClick={() => setIsDrawerOpen(true)} />

      <CartDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        cart={cart}
        total={cartTotal}
        onAdd={handleAdd}
        onRemove={handleRemove}
        onDelete={handleDelete}
        scanMode={scanMode}
        tableNumber={tableNumber}
        whatsapp={data.restaurant.whatsapp}
        onSubmitOrder={handleSubmitOrder}
      />

      {needsTable && <TableModal onSubmit={handleTableSubmit} />}

      {scanMode && hasSubmittedOrder && <OrderTracker />}
    </div>
  );
}
