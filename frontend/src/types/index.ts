// Types globaux de l'application mybeauty.tn

export interface Variant {
  name: string;
  color: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  category: 'visage' | 'levres' | 'yeux' | 'parfums' | 'soins';
  price: number;
  description: string;
  ingredients?: string;
  instructions?: string;
  badge?: 'Nouveau' | 'Bestseller' | null;
  stock: number;
  variants?: Variant[];
  reviews?: Review[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  variant?: string;
}

export interface CustomerInfo {
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  items: CartItem[];
  customer: CustomerInfo;
  subtotal: number;
  shipping: number;
  total: number;
  status: 'En attente' | 'Confirmée' | 'Expédiée' | 'Livrée';
  createdAt: string;
}

export interface AdminStats {
  totalOrders: number;
  todaysRevenue: string;
  activeProducts: number;
  totalClients: number;
  clients: ClientRecord[];
}

export interface ClientRecord {
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  orders: number;
  total: number;
}

export type CategoryFilter = 'tous' | 'visage' | 'levres' | 'yeux' | 'parfums' | 'soins';

export type OrderStatus = 'En attente' | 'Confirmée' | 'Expédiée' | 'Livrée';
