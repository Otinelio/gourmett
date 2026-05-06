import React, { useState, useEffect } from 'react';
import { LogOut, Plus, Pencil, Trash2, Save, Copy, ChevronUp, ChevronDown, CheckCircle, XCircle } from 'lucide-react';
import { ADMIN_PASSWORD, getRestaurantData, saveRestaurantData, DEFAULT_DATA } from '../data/defaultData';
import './AdminPage.css';

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState(false);
  
  const [activeTab, setActiveTab] = useState('menu');
  const [data, setData] = useState(getRestaurantData());

  useEffect(() => {
    const auth = localStorage.getItem('adminAuth');
    if (auth === 'true') setIsAuthenticated(true);
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      localStorage.setItem('adminAuth', 'true');
      setIsAuthenticated(true);
      setLoginError(false);
    } else {
      setLoginError(true);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminAuth');
    setIsAuthenticated(false);
  };

  const saveData = (newData) => {
    setData(newData);
    saveRestaurantData(newData);
  };

  // ─── Menu Item Handlers ───
  const toggleItemAvailability = (id) => {
    const newData = {
      ...data,
      items: data.items.map(item => 
        item.id === id ? { ...item, available: !item.available } : item
      )
    };
    saveData(newData);
  };

  const deleteItem = (id) => {
    if (window.confirm('Supprimer ce plat ?')) {
      const newData = {
        ...data,
        items: data.items.filter(item => item.id !== id)
      };
      saveData(newData);
    }
  };

  // ─── Category Handlers ───
  const moveCategory = (index, direction) => {
    const newCategories = [...data.categories];
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= newCategories.length) return;
    
    [newCategories[index], newCategories[targetIndex]] = [newCategories[targetIndex], newCategories[index]];
    
    // Update order property
    newCategories.forEach((cat, i) => cat.order = i);
    
    saveData({ ...data, categories: newCategories });
  };

  // ─── Export ───
  const copyConfig = () => {
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    alert('Configuration copiée dans le presse-papier !');
  };

  if (!isAuthenticated) {
    return (
      <div className="admin-login-page">
        <div className="login-card">
          <h1 className="login-title">Le Gourmet</h1>
          <p className="login-subtitle">Dashboard Administrateur</p>
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label>Mot de passe</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoFocus
                className={loginError ? 'input-error' : ''}
              />
              {loginError && <p className="error-msg">Mot de passe incorrect</p>}
            </div>
            <button type="submit" className="login-btn">Connexion</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <header className="admin-header">
        <div className="header-left">
          <span className="admin-brand">Le Gourmet — Admin</span>
        </div>
        <button onClick={handleLogout} className="logout-btn">
          <LogOut size={18} />
          Déconnexion
        </button>
      </header>

      <div className="admin-main">
        <nav className="admin-nav">
          <button className={activeTab === 'menu' ? 'active' : ''} onClick={() => setActiveTab('menu')}>Menu</button>
          <button className={activeTab === 'categories' ? 'active' : ''} onClick={() => setActiveTab('categories')}>Catégories</button>
          <button className={activeTab === 'params' ? 'active' : ''} onClick={() => setActiveTab('params')}>Paramètres</button>
          <button className={activeTab === 'export' ? 'active' : ''} onClick={() => setActiveTab('export')}>Export</button>
        </nav>

        <div className="admin-content">
          {activeTab === 'menu' && (
            <div className="admin-section">
              <div className="section-header">
                <h2>Gestion du Menu</h2>
                <button className="add-btn-admin"><Plus size={16} /> Nouveau plat</button>
              </div>
              
              {data.categories.sort((a, b) => a.order - b.order).map(cat => (
                <div key={cat.id} className="admin-category-group">
                  <h3>{cat.name}</h3>
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Plat</th>
                        <th>Prix</th>
                        <th>Statut</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.items.filter(i => i.categoryId === cat.id).sort((a, b) => a.order - b.order).map(item => (
                        <tr key={item.id}>
                          <td>
                            <div className="item-info">
                              <strong>{item.name}</strong>
                              <p>{item.description}</p>
                            </div>
                          </td>
                          <td>{item.price.toLocaleString()} FCFA</td>
                          <td>
                            <button 
                              className={`status-toggle ${item.available ? 'on' : 'off'}`}
                              onClick={() => toggleItemAvailability(item.id)}
                            >
                              {item.available ? <CheckCircle size={16} /> : <XCircle size={16} />}
                              {item.available ? 'Disponible' : 'Épuisé'}
                            </button>
                          </td>
                          <td>
                            <div className="table-actions">
                              <button className="edit-icon"><Pencil size={16} /></button>
                              <button className="delete-icon" onClick={() => deleteItem(item.id)}><Trash2 size={16} /></button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'categories' && (
            <div className="admin-section">
              <div className="section-header">
                <h2>Catégories</h2>
                <button className="add-btn-admin"><Plus size={16} /> Nouvelle catégorie</button>
              </div>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Ordre</th>
                    <th>Nom</th>
                    <th>Nombre de plats</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {data.categories.sort((a, b) => a.order - b.order).map((cat, idx) => (
                    <tr key={cat.id}>
                      <td>
                        <div className="order-actions">
                          <button onClick={() => moveCategory(idx, -1)} disabled={idx === 0}><ChevronUp size={16} /></button>
                          <button onClick={() => moveCategory(idx, 1)} disabled={idx === data.categories.length - 1}><ChevronDown size={16} /></button>
                        </div>
                      </td>
                      <td><strong>{cat.name}</strong></td>
                      <td>{data.items.filter(i => i.categoryId === cat.id).length}</td>
                      <td>
                        <div className="table-actions">
                          <button className="edit-icon"><Pencil size={16} /></button>
                          <button className="delete-icon"><Trash2 size={16} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'params' && (
            <div className="admin-section">
              <div className="section-header">
                <h2>Paramètres du Restaurant</h2>
                <button className="save-btn-admin" onClick={() => saveData(data)}><Save size={16} /> Enregistrer</button>
              </div>
              <div className="params-form">
                <div className="form-group">
                  <label>Nom du restaurant</label>
                  <input 
                    type="text" 
                    value={data.restaurant.name}
                    onChange={e => saveData({ ...data, restaurant: { ...data.restaurant, name: e.target.value } })}
                  />
                </div>
                <div className="form-group">
                  <label>Tagline</label>
                  <input 
                    type="text" 
                    value={data.restaurant.tagline}
                    onChange={e => saveData({ ...data, restaurant: { ...data.restaurant, tagline: e.target.value } })}
                  />
                </div>
                <div className="form-group">
                  <label>Numéro WhatsApp (ex: 22890000000)</label>
                  <input 
                    type="text" 
                    value={data.restaurant.whatsapp}
                    onChange={e => saveData({ ...data, restaurant: { ...data.restaurant, whatsapp: e.target.value } })}
                  />
                </div>
                <div className="form-group">
                  <label>Adresse</label>
                  <textarea 
                    value={data.restaurant.address}
                    onChange={e => saveData({ ...data, restaurant: { ...data.restaurant, address: e.target.value } })}
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'export' && (
            <div className="admin-section">
              <div className="section-header">
                <h2>Export / Config</h2>
              </div>
              <div className="export-card">
                <p>Partagez ce JSON avec votre développeur pour mettre à jour les données par défaut du site.</p>
                <button className="copy-btn-admin" onClick={copyConfig}>
                  <Copy size={16} />
                  Copier la config JSON
                </button>
                <button className="reset-btn-admin" onClick={() => {
                  if (window.confirm('Réinitialiser toutes les données ?')) saveData(DEFAULT_DATA);
                }}>
                  Réinitialiser aux données par défaut
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
