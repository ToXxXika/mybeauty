// Client API — communication avec le backend mybeauty.tn
import { Product, Order, CustomerInfo, CartItem, AdminStats, OrderStatus } from '@/types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// Gestion des erreurs HTTP
async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const error = await res.json().catch(() => ({ error: 'Erreur réseau' }));
    throw new Error(error.error || `Erreur HTTP ${res.status}`);
  }
  return res.json() as Promise<T>;
}

// === Produits ===
export async function fetchProducts(category?: string): Promise<Product[]> {
  const url = category && category !== 'tous'
    ? `${API_URL}/api/products?category=${category}`
    : `${API_URL}/api/products`;
  const res = await fetch(url);
  return handleResponse<Product[]>(res);
}

export async function fetchProductById(id: string): Promise<Product> {
  const res = await fetch(`${API_URL}/api/products/${id}`);
  return handleResponse<Product>(res);
}

// === Commandes ===
export async function createOrder(data: {
  items: CartItem[];
  customer: CustomerInfo;
  subtotal: number;
  shipping: number;
  total: number;
}): Promise<Order> {
  const res = await fetch(`${API_URL}/api/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return handleResponse<Order>(res);
}

// === Admin ===
export async function adminLogin(password: string): Promise<{ token: string }> {
  const res = await fetch(`${API_URL}/api/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password })
  });
  return handleResponse<{ token: string }>(res);
}

export async function fetchAdminStats(token: string): Promise<AdminStats> {
  const res = await fetch(`${API_URL}/api/admin/stats`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return handleResponse<AdminStats>(res);
}

export async function fetchAllOrders(token: string): Promise<Order[]> {
  const res = await fetch(`${API_URL}/api/orders`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return handleResponse<Order[]>(res);
}

export async function updateOrderStatus(token: string, orderId: string, status: OrderStatus): Promise<Order> {
  const res = await fetch(`${API_URL}/api/orders/${orderId}/status`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({ status })
  });
  return handleResponse<Order>(res);
}

export async function createProduct(token: string, data: Partial<Product>): Promise<Product> {
  const res = await fetch(`${API_URL}/api/products`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(data)
  });
  return handleResponse<Product>(res);
}

export async function updateProduct(token: string, id: string, data: Partial<Product>): Promise<Product> {
  const res = await fetch(`${API_URL}/api/products/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(data)
  });
  return handleResponse<Product>(res);
}

export async function deleteProduct(token: string, id: string): Promise<void> {
  const res = await fetch(`${API_URL}/api/products/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` }
  });
  return handleResponse<void>(res);
}

export async function fetchAdminClients(token: string) {
  const res = await fetch(`${API_URL}/api/admin/clients`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return handleResponse(res);
}
