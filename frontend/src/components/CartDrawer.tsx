'use client';
import React from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import ProductImage from './ProductImage';

export default function CartDrawer() {
  const { items, isOpen, closeDrawer, removeItem, updateQuantity, totalPrice } = useCart();

  const subtotal = totalPrice;
  const shipping = subtotal > 0 && subtotal < 80 ? 7 : 0;
  const total = subtotal + shipping;

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 animate-fade-in"
        onClick={closeDrawer}
      />

      {/* Drawer */}
      <div className="fixed top-0 right-0 h-full w-full sm:w-[420px] bg-white z-50 flex flex-col animate-slide-in-right shadow-2xl shadow-black/10">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <div>
            <h2 className="font-playfair text-xl font-medium text-[#1d1d1f]">Mon Panier</h2>
            <p className="font-dm text-xs text-gray-400 mt-0.5">{items.length} article{items.length !== 1 ? 's' : ''}</p>
          </div>
          <button
            onClick={closeDrawer}
            className="p-2 text-[#1d1d1f] hover:text-[#a0825a] transition-colors"
            aria-label="Fermer"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Articles */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-16">
              <div className="text-6xl mb-4 opacity-30">🛒</div>
              <p className="font-playfair text-lg text-noir/60 mb-2">Votre panier est vide</p>
              <p className="font-dm text-sm text-gray-400 mb-6">Découvrez notre collection de cosmétiques</p>
              <button
                onClick={closeDrawer}
                className="btn-primary text-xs"
              >
                Explorer la boutique
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={`${item.product.id}-${item.variant}`} className="flex gap-4 py-3 border-b border-gray-50">
                {/* Image */}
                <div className="relative w-20 h-24 bg-[#f5f0e8] flex-shrink-0 rounded-xl overflow-hidden">
                  <ProductImage product={item.product} fill sizes="80px" />
                </div>

                {/* Infos */}
                <div className="flex-1 min-w-0">
                  <h4 className="font-dm text-sm font-medium text-[#1d1d1f] leading-tight mb-0.5 truncate">
                    {item.product.name}
                  </h4>
                  {item.variant && (
                    <p className="font-dm text-xs text-gray-400 mb-2">{item.variant}</p>
                  )}
                  <p className="font-dm text-sm font-medium text-[#a0825a] mb-3">
                    {item.product.price.toFixed(2)} TND
                  </p>

                  {/* Quantité */}
                  <div className="flex items-center gap-3">
                    <div className="flex items-center border border-[rgba(0,0,0,0.08)] rounded-xl">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.variant, item.quantity - 1)}
                        className="w-7 h-7 flex items-center justify-center text-[#1d1d1f] hover:bg-[#f5f0e8] transition-colors font-dm text-sm rounded-l-xl"
                      >
                        −
                      </button>
                      <span className="w-8 text-center font-dm text-sm text-[#1d1d1f]">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.variant, item.quantity + 1)}
                        className="w-7 h-7 flex items-center justify-center text-[#1d1d1f] hover:bg-[#f5f0e8] transition-colors font-dm text-sm rounded-r-xl"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => removeItem(item.product.id, item.variant)}
                      className="text-gray-300 hover:text-red-400 transition-colors ml-auto"
                      aria-label="Supprimer"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <polyline points="3,6 5,6 21,6" /><path d="M19,6v14a2,2 0 0,1-2,2H7a2,2 0 0,1-2-2V6m3,0V4a2,2 0 0,1 2-2h4a2,2 0 0,1 2,2v2" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Résumé & Actions */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-gray-100 bg-white">
            {/* Livraison gratuite */}
            {shipping > 0 && (
              <div className="mb-4 bg-[#a0825a]/8 px-4 py-2.5 rounded-xl">
                <p className="font-dm text-xs text-[#6e6e73]">
                  Plus que <span className="font-medium text-[#a0825a]">{(80 - subtotal).toFixed(2)} TND</span> pour la livraison gratuite !
                </p>
                <div className="mt-1.5 h-1 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#a0825a] rounded-full transition-all duration-300"
                    style={{ width: `${Math.min((subtotal / 80) * 100, 100)}%` }}
                  />
                </div>
              </div>
            )}

            <div className="space-y-2 mb-4">
              <div className="flex justify-between font-dm text-sm text-gray-500">
                <span>Sous-total</span>
                <span>{subtotal.toFixed(2)} TND</span>
              </div>
              <div className="flex justify-between font-dm text-sm text-gray-500">
                <span>Livraison</span>
                <span className={shipping === 0 ? 'text-green-600 font-medium' : ''}>
                  {shipping === 0 ? 'Gratuite' : `${shipping.toFixed(2)} TND`}
                </span>
              </div>
              <div className="flex justify-between font-dm font-medium text-[#1d1d1f] pt-2 border-t border-[rgba(0,0,0,0.06)]">
                <span>Total</span>
                <span>{total.toFixed(2)} TND</span>
              </div>
            </div>

            <Link
              href="/commande"
              onClick={closeDrawer}
              className="btn-rose w-full text-center block py-3 text-sm"
            >
              Passer la commande
            </Link>
            <Link
              href="/panier"
              onClick={closeDrawer}
              className="btn-outline w-full text-center block mt-2 py-2.5 text-xs"
            >
              Voir le panier
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
