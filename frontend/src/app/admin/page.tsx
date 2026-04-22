'use client';
import React, { useState, useEffect } from 'react';
import {
  adminLogin, fetchAdminStats, fetchAllOrders, updateOrderStatus,
  fetchProducts, createProduct, updateProduct, deleteProduct, fetchAdminClients
} from '@/lib/api';
import { Product, Order, AdminStats, ClientRecord, OrderStatus } from '@/types';

type AdminTab = 'overview' | 'orders' | 'products' | 'clients';

export default function AdminPage() {
  const [token, setToken] = useState<string | null>(null);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [logging, setLogging] = useState(false);

  // Charger le token depuis sessionStorage
  useEffect(() => {
    const saved = sessionStorage.getItem('admin_token');
    if (saved) setToken(saved);
  }, []);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLogging(true);
    setLoginError('');
    try {
      const { token: t } = await adminLogin(password);
      sessionStorage.setItem('admin_token', t);
      setToken(t);
    } catch {
      setLoginError('Mot de passe incorrect');
    } finally {
      setLogging(false);
    }
  }

  function handleLogout() {
    sessionStorage.removeItem('admin_token');
    setToken(null);
    setPassword('');
  }

  if (!token) {
    return <AdminLogin password={password} setPassword={setPassword} onLogin={handleLogin} error={loginError} loading={logging} />;
  }

  return <AdminDashboard token={token} onLogout={handleLogout} />;
}

// ========= Écran de connexion =========
function AdminLogin({
  password, setPassword, onLogin, error, loading
}: {
  password: string; setPassword: (v: string) => void;
  onLogin: (e: React.FormEvent) => void; error: string; loading: boolean;
}) {
  return (
    <div className="min-h-screen bg-noir flex items-center justify-center px-4">
      <div className="bg-[#111] w-full max-w-sm p-8">
        <div className="text-center mb-8">
          <span className="font-playfair italic text-2xl text-creme">my beauty</span>
          <span className="font-playfair font-bold text-2xl text-or">.tn</span>
          <p className="font-dm text-xs uppercase tracking-widest text-gray-500 mt-2">Administration</p>
        </div>

        <form onSubmit={onLogin} className="space-y-4">
          <div>
            <label className="font-dm text-xs uppercase tracking-wider text-gray-400 block mb-2">Mot de passe</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full bg-white/5 border border-white/10 text-creme font-dm text-sm px-4 py-3 outline-none focus:border-or/50 transition-colors"
              placeholder="••••••••"
              autoFocus
            />
            {error && <p className="font-dm text-xs text-red-400 mt-1">{error}</p>}
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-or text-noir font-dm text-sm uppercase tracking-wider py-3 hover:bg-or-light transition-colors disabled:opacity-60"
          >
            {loading ? 'Connexion...' : 'Se connecter'}
          </button>
        </form>
      </div>
    </div>
  );
}

// ========= Dashboard =========
function AdminDashboard({ token, onLogout }: { token: string; onLogout: () => void }) {
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [clients, setClients] = useState<ClientRecord[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadData();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab]);

  async function loadData() {
    setLoading(true);
    try {
      if (activeTab === 'overview') {
        const s = await fetchAdminStats(token);
        setStats(s);
      } else if (activeTab === 'orders') {
        const o = await fetchAllOrders(token);
        setOrders(o.reverse());
      } else if (activeTab === 'products') {
        const p = await fetchProducts();
        setProducts(p);
      } else if (activeTab === 'clients') {
        const c = await fetchAdminClients(token);
        setClients(c as ClientRecord[]);
      }
    } catch {
      // Erreur silencieuse
    } finally {
      setLoading(false);
    }
  }

  const sidebarItems: { tab: AdminTab; label: string; icon: React.ReactNode }[] = [
    { tab: 'overview', label: 'Vue d\'ensemble', icon: <GridIcon /> },
    { tab: 'orders', label: 'Commandes', icon: <OrderIcon /> },
    { tab: 'products', label: 'Produits', icon: <ProductIcon /> },
    { tab: 'clients', label: 'Clients', icon: <ClientIcon /> }
  ];

  return (
    <div className="min-h-screen bg-[#0d0d0d] flex">
      {/* Sidebar */}
      <aside className="w-60 bg-[#111] border-r border-white/5 flex flex-col fixed h-full z-20">
        <div className="p-5 border-b border-white/5">
          <div>
            <span className="font-playfair italic text-lg text-creme">my beauty</span>
            <span className="font-playfair font-bold text-lg text-or">.tn</span>
          </div>
          <p className="font-dm text-xs text-gray-500 mt-0.5">Tableau de bord</p>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {sidebarItems.map(item => (
            <button
              key={item.tab}
              onClick={() => setActiveTab(item.tab)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 font-dm text-sm transition-colors text-left ${
                activeTab === item.tab
                  ? 'bg-or/10 text-or'
                  : 'text-gray-400 hover:text-creme hover:bg-white/5'
              }`}
            >
              <span className={activeTab === item.tab ? 'text-or' : 'text-gray-600'}>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-3 border-t border-white/5">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-2 px-3 py-2 font-dm text-xs text-gray-500 hover:text-red-400 transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            Déconnexion
          </button>
        </div>
      </aside>

      {/* Contenu */}
      <main className="ml-60 flex-1 p-8 overflow-auto">
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="font-playfair text-or animate-pulse">Chargement...</div>
          </div>
        ) : (
          <>
            {activeTab === 'overview' && stats && <OverviewTab stats={stats} />}
            {activeTab === 'orders' && (
              <OrdersTab
                orders={orders}
                token={token}
                onRefresh={loadData}
              />
            )}
            {activeTab === 'products' && (
              <ProductsTab
                products={products}
                token={token}
                onRefresh={loadData}
              />
            )}
            {activeTab === 'clients' && <ClientsTab clients={clients} />}
          </>
        )}
      </main>
    </div>
  );
}

// ========= Vue d'ensemble =========
function OverviewTab({ stats }: { stats: AdminStats }) {
  const cards = [
    { label: 'Commandes totales', value: stats.totalOrders, icon: <OrderIcon />, color: 'text-or' },
    { label: 'Revenus aujourd\'hui', value: `${stats.todaysRevenue} TND`, icon: <RevenueIcon />, color: 'text-green-400' },
    { label: 'Produits actifs', value: stats.activeProducts, icon: <ProductIcon />, color: 'text-rose' },
    { label: 'Clients uniques', value: stats.totalClients, icon: <ClientIcon />, color: 'text-blue-400' }
  ];

  return (
    <div className="animate-fade-in">
      <h1 className="font-playfair text-2xl text-creme mb-6">Vue d&apos;ensemble</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {cards.map(c => (
          <div key={c.label} className="bg-[#111] border border-white/5 p-5">
            <div className={`${c.color} mb-3`}>{c.icon}</div>
            <p className="font-playfair text-2xl font-medium text-creme mb-1">{c.value}</p>
            <p className="font-dm text-xs text-gray-500 uppercase tracking-wider">{c.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ========= Commandes =========
function OrdersTab({ orders, token, onRefresh }: { orders: Order[]; token: string; onRefresh: () => void }) {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('tous');
  const [updating, setUpdating] = useState<string | null>(null);

  const filtered = orders.filter(o => {
    const matchSearch = search === '' ||
      `${o.customer.firstName} ${o.customer.lastName}`.toLowerCase().includes(search.toLowerCase()) ||
      o.customer.phone.includes(search) ||
      o.orderNumber.includes(search);
    const matchStatus = filterStatus === 'tous' || o.status === filterStatus;
    return matchSearch && matchStatus;
  });

  async function handleStatusChange(orderId: string, status: OrderStatus) {
    setUpdating(orderId);
    try {
      await updateOrderStatus(token, orderId, status);
      onRefresh();
    } catch {
      // Erreur
    } finally {
      setUpdating(null);
    }
  }

  const statusColors: Record<string, string> = {
    'En attente': 'text-yellow-400 bg-yellow-400/10',
    'Confirmée': 'text-blue-400 bg-blue-400/10',
    'Expédiée': 'text-purple-400 bg-purple-400/10',
    'Livrée': 'text-green-400 bg-green-400/10'
  };

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-playfair text-2xl text-creme">Commandes</h1>
        <span className="font-dm text-xs text-gray-400">{filtered.length} commande(s)</span>
      </div>

      {/* Filtres */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Rechercher par nom, téléphone, n° commande..."
          className="bg-[#111] border border-white/10 text-creme font-dm text-xs px-4 py-2.5 outline-none focus:border-or/50 flex-1"
        />
        <select
          value={filterStatus}
          onChange={e => setFilterStatus(e.target.value)}
          className="bg-[#111] border border-white/10 text-creme font-dm text-xs px-4 py-2.5 outline-none focus:border-or/50"
        >
          <option value="tous">Tous les statuts</option>
          <option value="En attente">En attente</option>
          <option value="Confirmée">Confirmée</option>
          <option value="Expédiée">Expédiée</option>
          <option value="Livrée">Livrée</option>
        </select>
      </div>

      {/* Tableau */}
      <div className="bg-[#111] border border-white/5 overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/5">
              {['N° Commande', 'Client', 'Téléphone', 'Ville', 'Total', 'Date', 'Statut', 'Action'].map(h => (
                <th key={h} className="text-left px-4 py-3 font-dm text-xs uppercase tracking-wider text-gray-500">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={8} className="px-4 py-8 text-center font-dm text-sm text-gray-600">Aucune commande</td></tr>
            ) : (
              filtered.map(order => (
                <tr key={order.id} className="border-b border-white/5 hover:bg-white/2 transition-colors">
                  <td className="px-4 py-3 font-dm text-xs text-or">{order.orderNumber}</td>
                  <td className="px-4 py-3 font-dm text-xs text-creme">{order.customer.firstName} {order.customer.lastName}</td>
                  <td className="px-4 py-3 font-dm text-xs text-gray-400">{order.customer.phone}</td>
                  <td className="px-4 py-3 font-dm text-xs text-gray-400">{order.customer.city}</td>
                  <td className="px-4 py-3 font-dm text-xs text-creme font-medium">{order.total.toFixed(2)} TND</td>
                  <td className="px-4 py-3 font-dm text-xs text-gray-400">
                    {new Date(order.createdAt).toLocaleDateString('fr-FR')}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`font-dm text-xs px-2 py-1 ${statusColors[order.status] || 'text-gray-400'}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={order.status}
                      onChange={e => handleStatusChange(order.id, e.target.value as OrderStatus)}
                      disabled={updating === order.id}
                      className="bg-white/5 border border-white/10 text-creme font-dm text-xs px-2 py-1 outline-none disabled:opacity-50"
                    >
                      <option value="En attente">En attente</option>
                      <option value="Confirmée">Confirmée</option>
                      <option value="Expédiée">Expédiée</option>
                      <option value="Livrée">Livrée</option>
                    </select>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ========= Produits =========
function ProductsTab({ products, token, onRefresh }: { products: Product[]; token: string; onRefresh: () => void }) {
  const [showForm, setShowForm] = useState(false);
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [form, setForm] = useState({ name: '', category: 'visage', price: '', description: '', stock: '', badge: '' });
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState<string | null>(null);

  function openCreate() {
    setEditProduct(null);
    setForm({ name: '', category: 'visage', price: '', description: '', stock: '', badge: '' });
    setShowForm(true);
  }

  function openEdit(p: Product) {
    setEditProduct(p);
    setForm({
      name: p.name,
      category: p.category,
      price: p.price.toString(),
      description: p.description,
      stock: p.stock.toString(),
      badge: p.badge || ''
    });
    setShowForm(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const data = {
        name: form.name,
        category: form.category as Product['category'],
        price: parseFloat(form.price),
        description: form.description,
        stock: parseInt(form.stock),
        badge: (form.badge || null) as Product['badge']
      };
      if (editProduct) {
        await updateProduct(token, editProduct.id, data);
      } else {
        await createProduct(token, data);
      }
      setShowForm(false);
      onRefresh();
    } catch {
      // Erreur
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!window.confirm('Supprimer ce produit ?')) return;
    setDeleting(id);
    try {
      await deleteProduct(token, id);
      onRefresh();
    } catch {
      // Erreur
    } finally {
      setDeleting(null);
    }
  }

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-playfair text-2xl text-creme">Produits</h1>
        <button onClick={openCreate} className="bg-or text-noir font-dm text-xs uppercase tracking-wider px-4 py-2 hover:bg-or-light transition-colors">
          + Ajouter un produit
        </button>
      </div>

      {/* Formulaire */}
      {showForm && (
        <div className="bg-[#111] border border-white/5 p-6 mb-6 animate-slide-up">
          <h2 className="font-playfair text-lg text-creme mb-4">
            {editProduct ? `Modifier : ${editProduct.name}` : 'Nouveau produit'}
          </h2>
          <form onSubmit={handleSave} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="font-dm text-xs text-gray-400 uppercase tracking-wider block mb-1">Nom *</label>
              <input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} required
                className="w-full bg-white/5 border border-white/10 text-creme font-dm text-sm px-3 py-2 outline-none" />
            </div>
            <div>
              <label className="font-dm text-xs text-gray-400 uppercase tracking-wider block mb-1">Catégorie *</label>
              <select value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}
                className="w-full bg-white/5 border border-white/10 text-creme font-dm text-sm px-3 py-2 outline-none">
                <option value="visage">Visage</option>
                <option value="levres">Lèvres</option>
                <option value="yeux">Yeux</option>
                <option value="parfums">Parfums</option>
                <option value="soins">Soins</option>
              </select>
            </div>
            <div>
              <label className="font-dm text-xs text-gray-400 uppercase tracking-wider block mb-1">Prix (TND) *</label>
              <input type="number" step="0.01" value={form.price} onChange={e => setForm(p => ({ ...p, price: e.target.value }))} required
                className="w-full bg-white/5 border border-white/10 text-creme font-dm text-sm px-3 py-2 outline-none" />
            </div>
            <div>
              <label className="font-dm text-xs text-gray-400 uppercase tracking-wider block mb-1">Stock *</label>
              <input type="number" value={form.stock} onChange={e => setForm(p => ({ ...p, stock: e.target.value }))} required
                className="w-full bg-white/5 border border-white/10 text-creme font-dm text-sm px-3 py-2 outline-none" />
            </div>
            <div className="sm:col-span-2">
              <label className="font-dm text-xs text-gray-400 uppercase tracking-wider block mb-1">Description *</label>
              <textarea value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} required rows={3}
                className="w-full bg-white/5 border border-white/10 text-creme font-dm text-sm px-3 py-2 outline-none resize-none" />
            </div>
            <div>
              <label className="font-dm text-xs text-gray-400 uppercase tracking-wider block mb-1">Badge</label>
              <select value={form.badge} onChange={e => setForm(p => ({ ...p, badge: e.target.value }))}
                className="w-full bg-white/5 border border-white/10 text-creme font-dm text-sm px-3 py-2 outline-none">
                <option value="">Aucun</option>
                <option value="Nouveau">Nouveau</option>
                <option value="Bestseller">Bestseller</option>
              </select>
            </div>
            <div className="sm:col-span-2 flex gap-3">
              <button type="submit" disabled={saving}
                className="bg-or text-noir font-dm text-xs uppercase tracking-wider px-6 py-2 hover:bg-or-light transition-colors disabled:opacity-60">
                {saving ? 'Enregistrement...' : 'Enregistrer'}
              </button>
              <button type="button" onClick={() => setShowForm(false)}
                className="border border-white/20 text-gray-400 font-dm text-xs uppercase tracking-wider px-6 py-2 hover:text-creme transition-colors">
                Annuler
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Tableau */}
      <div className="bg-[#111] border border-white/5 overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/5">
              {['Nom', 'Catégorie', 'Prix', 'Stock', 'Badge', 'Actions'].map(h => (
                <th key={h} className="text-left px-4 py-3 font-dm text-xs uppercase tracking-wider text-gray-500">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id} className="border-b border-white/5 hover:bg-white/2 transition-colors">
                <td className="px-4 py-3 font-dm text-sm text-creme">{p.name}</td>
                <td className="px-4 py-3 font-dm text-xs text-gray-400 capitalize">{p.category}</td>
                <td className="px-4 py-3 font-dm text-xs text-or font-medium">{p.price.toFixed(2)} TND</td>
                <td className="px-4 py-3 font-dm text-xs text-gray-400">{p.stock}</td>
                <td className="px-4 py-3">
                  {p.badge && (
                    <span className={`font-dm text-xs px-2 py-0.5 ${p.badge === 'Nouveau' ? 'bg-or/20 text-or' : 'bg-white/10 text-creme'}`}>
                      {p.badge}
                    </span>
                  )}
                </td>
                <td className="px-4 py-3 flex gap-2">
                  <button onClick={() => openEdit(p)}
                    className="font-dm text-xs text-blue-400 hover:text-blue-300 uppercase tracking-wider">
                    Modifier
                  </button>
                  <button onClick={() => handleDelete(p.id)} disabled={deleting === p.id}
                    className="font-dm text-xs text-red-400 hover:text-red-300 uppercase tracking-wider disabled:opacity-50">
                    {deleting === p.id ? '...' : 'Supprimer'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ========= Clients =========
function ClientsTab({ clients }: { clients: ClientRecord[] }) {
  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-playfair text-2xl text-creme">Clients</h1>
        <span className="font-dm text-xs text-gray-400">{clients.length} client(s) enregistré(s)</span>
      </div>

      <div className="bg-[#111] border border-white/5 overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/5">
              {['Nom', 'Téléphone', 'Ville', 'Adresse', 'Commandes', 'Total dépensé'].map(h => (
                <th key={h} className="text-left px-4 py-3 font-dm text-xs uppercase tracking-wider text-gray-500">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {clients.length === 0 ? (
              <tr><td colSpan={6} className="px-4 py-8 text-center font-dm text-sm text-gray-600">Aucun client pour le moment</td></tr>
            ) : (
              clients.map((c, i) => (
                <tr key={i} className="border-b border-white/5 hover:bg-white/2 transition-colors">
                  <td className="px-4 py-3 font-dm text-sm text-creme">{c.firstName} {c.lastName}</td>
                  <td className="px-4 py-3 font-dm text-xs text-gray-400">{c.phone}</td>
                  <td className="px-4 py-3 font-dm text-xs text-gray-400">{c.city}</td>
                  <td className="px-4 py-3 font-dm text-xs text-gray-400 max-w-xs truncate">{c.address}</td>
                  <td className="px-4 py-3 font-dm text-xs text-or font-medium">{c.orders}</td>
                  <td className="px-4 py-3 font-dm text-xs text-green-400 font-medium">{c.total.toFixed(2)} TND</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ======= Icons =======
function GridIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /></svg>;
}
function OrderIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>;
}
function ProductIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" /><line x1="8" y1="18" x2="21" y2="18" /><line x1="3" y1="6" x2="3.01" y2="6" /><line x1="3" y1="12" x2="3.01" y2="12" /><line x1="3" y1="18" x2="3.01" y2="18" /></svg>;
}
function ClientIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>;
}
function RevenueIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>;
}
