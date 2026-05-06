/* ═══════════════════════════════════════════════════════
   LE GOURMET — Data Layer
   localStorage-based state management
   ═══════════════════════════════════════════════════════ */

export const ADMIN_PASSWORD = "gourmet2025";
export const ORDERS_KEY = "leGourmet_orders";

export const DEFAULT_DATA = {
  restaurant: {
    name: "Le Gourmet",
    whatsapp: "22890434335",
    address: "Quartier de la Caisse, à côté de la Poste, Lomé, Togo",
    hours: "Mar–Dim : 11h30–15h00 · 19h00–23h00 | Lundi : Fermé",
    tagline: "Restaurant Gastronomique à Lomé",
    instagram: "https://www.instagram.com/legourmetlome/",
    facebook: "",
  },
  categories: [
    { id: "cat_1", name: "Entrées", order: 0 },
    { id: "cat_2", name: "Poissons & Fruits de mer", order: 1 },
    { id: "cat_3", name: "Viandes & Grillades", order: 2 },
    { id: "cat_4", name: "Accompagnements", order: 3 },
    { id: "cat_5", name: "Desserts", order: 4 },
    { id: "cat_6", name: "Boissons", order: 5 },
    { id: "cat_7", name: "Bar Craft & Vins", order: 6 },
  ],
  items: [
    { id: "item_1", categoryId: "cat_1", name: "Carpaccio de thon", description: "Thon rouge, vinaigrette agrumes, herbes fraîches", price: 8500, imageUrl: "", available: true, order: 0 },
    { id: "item_2", categoryId: "cat_1", name: "Velouté de homard", description: "Bisque onctueuse, crème fraîche, ciboulette, croûtons dorés", price: 7500, imageUrl: "", available: true, order: 1 },
    { id: "item_3", categoryId: "cat_1", name: "Salade du Garden", description: "Mesclun, avocat, mangue, noix de cajou, vinaigrette passion", price: 6000, imageUrl: "", available: true, order: 2 },
    { id: "item_4", categoryId: "cat_2", name: "Homard grillé", description: "Homard entier, beurre citronné, légumes de saison", price: 28000, imageUrl: "", available: true, order: 0 },
    { id: "item_5", categoryId: "cat_2", name: "Filet de bar", description: "Bar sauvage, risotto aux herbes, sauce vierge", price: 18000, imageUrl: "", available: true, order: 1 },
    { id: "item_6", categoryId: "cat_2", name: "Crevettes flambées", description: "Crevettes géantes, flambées au cognac, riz basmati", price: 16000, imageUrl: "", available: true, order: 2 },
    { id: "item_7", categoryId: "cat_3", name: "Côte de bœuf", description: "300g, sauce au poivre, gratin dauphinois", price: 22000, imageUrl: "", available: true, order: 0 },
    { id: "item_8", categoryId: "cat_3", name: "Filet mignon", description: "Médaillon de porc, sauce forestière, purée truffée", price: 19000, imageUrl: "", available: true, order: 1 },
    { id: "item_9", categoryId: "cat_3", name: "Souris d'agneau", description: "Confite 7 heures, jus réduit, légumes racines", price: 21000, imageUrl: "", available: true, order: 2 },
    { id: "item_10", categoryId: "cat_4", name: "Gratin dauphinois", description: "Pommes de terre, crème, gruyère fondu", price: 4500, imageUrl: "", available: true, order: 0 },
    { id: "item_11", categoryId: "cat_4", name: "Légumes de saison", description: "Poêlée de légumes frais du marché", price: 3500, imageUrl: "", available: true, order: 1 },
    { id: "item_12", categoryId: "cat_5", name: "Fondant au chocolat", description: "Cœur coulant, glace vanille, éclats de fève de cacao", price: 7000, imageUrl: "", available: true, order: 0 },
    { id: "item_13", categoryId: "cat_5", name: "Crème brûlée", description: "Vanille Bourbon, caramel craquant", price: 5500, imageUrl: "", available: true, order: 1 },
    { id: "item_14", categoryId: "cat_6", name: "Eau minérale", description: "Plate ou gazeuse, 75cl", price: 2000, imageUrl: "", available: true, order: 0 },
    { id: "item_15", categoryId: "cat_6", name: "Jus de fruits frais", description: "Ananas, mangue, passion ou cocktail maison", price: 3000, imageUrl: "", available: true, order: 1 },
    { id: "item_16", categoryId: "cat_7", name: "Verre de vin rouge", description: "Sélection du sommelier, Bordeaux ou Côtes-du-Rhône", price: 6000, imageUrl: "", available: true, order: 0 },
    { id: "item_17", categoryId: "cat_7", name: "Whisky single malt", description: "Au choix parmi notre cave de 200+ références", price: 8000, imageUrl: "", available: true, order: 1 },
    { id: "item_18", categoryId: "cat_7", name: "Cocktail signature", description: "Création du barman — fruits tropicaux et spiritueux fins", price: 7000, imageUrl: "", available: true, order: 2 },
  ],
};

export function getRestaurantData() {
  try {
    const stored = localStorage.getItem("restaurantData");
    return stored ? JSON.parse(stored) : DEFAULT_DATA;
  } catch {
    return DEFAULT_DATA;
  }
}

export function saveRestaurantData(data) {
  localStorage.setItem("restaurantData", JSON.stringify(data));
}

// ─── Cart ───
export function getCart() {
  try {
    const stored = localStorage.getItem("cart");
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

export function clearCart() {
  localStorage.removeItem("cart");
}

// ─── Orders ───
export function getOrders() {
  try {
    const stored = localStorage.getItem(ORDERS_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function submitOrder(cartItems, note, tableNumber) {
  const orders = getOrders();
  const newOrder = {
    id: "order_" + Date.now(),
    tableNumber,
    items: cartItems.map(i => ({ name: i.name, qty: i.qty, price: i.price })),
    note: note || "",
    total: cartItems.reduce((s, i) => s + i.price * i.qty, 0),
    status: "pending",
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
  orders.push(newOrder);
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  localStorage.setItem("lastOrderId", newOrder.id);
  return newOrder;
}

export function updateOrderStatus(orderId, newStatus) {
  const orders = getOrders();
  const idx = orders.findIndex(o => o.id === orderId);
  if (idx !== -1) {
    orders[idx].status = newStatus;
    orders[idx].updatedAt = Date.now();
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }
}

export function clearServedOrders() {
  const orders = getOrders().filter(o => o.status !== "served");
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

// ─── Audio ───
export function playOrderBeep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    [0, 0.18, 0.36].forEach(delay => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = "sine";
      osc.frequency.value = 880;
      gain.gain.setValueAtTime(0.6, ctx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + 0.12);
      osc.start(ctx.currentTime + delay);
      osc.stop(ctx.currentTime + delay + 0.15);
    });
  } catch (e) { /* audio not supported */ }
}

export function playClientBeep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = "sine";
    osc.frequency.value = 660;
    gain.gain.setValueAtTime(0.4, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.25);
  } catch (e) { /* audio not supported */ }
}

// ─── Format ───
export function formatPrice(price) {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " FCFA";
}
