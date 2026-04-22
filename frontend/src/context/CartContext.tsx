'use client';
// Contexte global du panier — persisté dans localStorage
import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { CartItem, Product } from '@/types';

interface CartState {
  items: CartItem[];
  isOpen: boolean;
}

type CartAction =
  | { type: 'ADD_ITEM'; product: Product; variant?: string }
  | { type: 'REMOVE_ITEM'; productId: string; variant?: string }
  | { type: 'UPDATE_QTY'; productId: string; variant: string | undefined; quantity: number }
  | { type: 'CLEAR_CART' }
  | { type: 'TOGGLE_DRAWER' }
  | { type: 'OPEN_DRAWER' }
  | { type: 'CLOSE_DRAWER' }
  | { type: 'LOAD_FROM_STORAGE'; items: CartItem[] };

interface CartContextValue extends CartState {
  addItem: (product: Product, variant?: string) => void;
  removeItem: (productId: string, variant?: string) => void;
  updateQuantity: (productId: string, variant: string | undefined, quantity: number) => void;
  clearCart: () => void;
  toggleDrawer: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
  totalItems: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextValue | null>(null);

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'LOAD_FROM_STORAGE':
      return { ...state, items: action.items };

    case 'ADD_ITEM': {
      const existingIndex = state.items.findIndex(
        i => i.product.id === action.product.id && i.variant === action.variant
      );
      if (existingIndex !== -1) {
        const updated = [...state.items];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + 1
        };
        return { ...state, items: updated };
      }
      return {
        ...state,
        items: [...state.items, { product: action.product, quantity: 1, variant: action.variant }]
      };
    }

    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter(
          i => !(i.product.id === action.productId && i.variant === action.variant)
        )
      };

    case 'UPDATE_QTY': {
      if (action.quantity <= 0) {
        return {
          ...state,
          items: state.items.filter(
            i => !(i.product.id === action.productId && i.variant === action.variant)
          )
        };
      }
      return {
        ...state,
        items: state.items.map(i =>
          i.product.id === action.productId && i.variant === action.variant
            ? { ...i, quantity: action.quantity }
            : i
        )
      };
    }

    case 'CLEAR_CART':
      return { ...state, items: [] };

    case 'TOGGLE_DRAWER':
      return { ...state, isOpen: !state.isOpen };

    case 'OPEN_DRAWER':
      return { ...state, isOpen: true };

    case 'CLOSE_DRAWER':
      return { ...state, isOpen: false };

    default:
      return state;
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [], isOpen: false });

  // Charger depuis localStorage au montage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('mybeauty_cart');
      if (saved) {
        const items = JSON.parse(saved) as CartItem[];
        dispatch({ type: 'LOAD_FROM_STORAGE', items });
      }
    } catch {
      // Ignorer les erreurs de parsing
    }
  }, []);

  // Persister dans localStorage à chaque changement
  useEffect(() => {
    localStorage.setItem('mybeauty_cart', JSON.stringify(state.items));
  }, [state.items]);

  const totalItems = state.items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = state.items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        ...state,
        addItem: (product, variant) => dispatch({ type: 'ADD_ITEM', product, variant }),
        removeItem: (productId, variant) => dispatch({ type: 'REMOVE_ITEM', productId, variant }),
        updateQuantity: (productId, variant, quantity) =>
          dispatch({ type: 'UPDATE_QTY', productId, variant, quantity }),
        clearCart: () => dispatch({ type: 'CLEAR_CART' }),
        toggleDrawer: () => dispatch({ type: 'TOGGLE_DRAWER' }),
        openDrawer: () => dispatch({ type: 'OPEN_DRAWER' }),
        closeDrawer: () => dispatch({ type: 'CLOSE_DRAWER' }),
        totalItems,
        totalPrice
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart doit être utilisé à l\'intérieur de CartProvider');
  return ctx;
}
