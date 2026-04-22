'use client';
import React from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import ProductImage from '@/components/ProductImage';

export default function PanierPage() {
  const { items, removeItem, updateQuantity, totalPrice } = useCart();

  const subtotal = totalPrice;
  const shipping = subtotal > 0 && subtotal < 80 ? 7 : 0;
  const total = subtotal + shipping;

  return (
    <div className="pt-20 min-h-screen">
      {/* En-tête */}
      <div className="bg-[#f8f0eb] py-12 text-center">
        <h1 className="font-playfair text-4xl font-light text-noir">Mon Panier</h1>
        <div className="w-16 h-px bg-or mx-auto mt-4" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {items.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-8xl mb-6 opacity-20">🛒</div>
            <h2 className="font-playfair text-2xl text-gray-400 mb-3">Votre panier est vide</h2>
            <p className="font-dm text-sm text-gray-400 mb-8">
              Découvrez nos cosmétiques de luxe et commencez votre expérience beauté.
            </p>
            <Link href="/boutique" className="btn-primary">
              Explorer la boutique
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Liste des articles */}
            <div className="lg:col-span-2 space-y-4">
              <div className="hidden sm:grid grid-cols-12 gap-4 font-dm text-xs uppercase tracking-widest text-gray-400 pb-3 border-b border-gray-100">
                <span className="col-span-5">Produit</span>
                <span className="col-span-2 text-center">Prix</span>
                <span className="col-span-3 text-center">Quantité</span>
                <span className="col-span-2 text-right">Total</span>
              </div>

              {items.map(item => (
                <div key={`${item.product.id}-${item.variant}`} className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center py-4 border-b border-gray-50">
                  {/* Produit */}
                  <div className="sm:col-span-5 flex items-center gap-4">
                    <div className="w-20 h-24 bg-[#f8f0eb] flex-shrink-0 flex items-center justify-center overflow-hidden">
                      <ProductImage product={item.product} />
                    </div>
                    <div>
                      <h3 className="font-playfair text-sm font-medium text-noir mb-0.5">{item.product.name}</h3>
                      {item.variant && (
                        <p className="font-dm text-xs text-gray-400 mb-2">{item.variant}</p>
                      )}
                      <button
                        onClick={() => removeItem(item.product.id, item.variant)}
                        className="font-dm text-xs text-gray-300 hover:text-red-400 transition-colors uppercase tracking-wider"
                      >
                        Supprimer
                      </button>
                    </div>
                  </div>

                  {/* Prix unitaire */}
                  <div className="sm:col-span-2 text-center">
                    <span className="font-dm text-sm text-gray-600">{item.product.price.toFixed(2)} TND</span>
                  </div>

                  {/* Quantité */}
                  <div className="sm:col-span-3 flex justify-center">
                    <div className="flex items-center border border-gray-200">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.variant, item.quantity - 1)}
                        className="w-9 h-9 flex items-center justify-center text-noir hover:bg-gray-50 transition-colors font-dm"
                      >
                        −
                      </button>
                      <span className="w-10 text-center font-dm text-sm">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.variant, item.quantity + 1)}
                        className="w-9 h-9 flex items-center justify-center text-noir hover:bg-gray-50 transition-colors font-dm"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Sous-total ligne */}
                  <div className="sm:col-span-2 text-right">
                    <span className="font-dm text-sm font-medium text-noir">
                      {(item.product.price * item.quantity).toFixed(2)} TND
                    </span>
                  </div>
                </div>
              ))}

              <div className="flex justify-between pt-4">
                <Link href="/boutique" className="font-dm text-xs uppercase tracking-wider text-gray-400 hover:text-noir transition-colors flex items-center gap-2">
                  ← Continuer mes achats
                </Link>
              </div>
            </div>

            {/* Résumé commande */}
            <div className="lg:col-span-1">
              <div className="bg-[#f8f0eb] p-6 sticky top-24">
                <h2 className="font-playfair text-xl font-medium text-noir mb-5">
                  Résumé de la commande
                </h2>

                {/* Livraison gratuite */}
                {subtotal < 80 && (
                  <div className="mb-5 bg-or/10 p-3 rounded">
                    <p className="font-dm text-xs text-noir/70 mb-2">
                      Plus que <span className="font-medium text-or">{(80 - subtotal).toFixed(2)} TND</span> pour la livraison gratuite !
                    </p>
                    <div className="h-1.5 bg-white/50 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-or rounded-full transition-all duration-300"
                        style={{ width: `${Math.min((subtotal / 80) * 100, 100)}%` }}
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-3 mb-5">
                  <div className="flex justify-between font-dm text-sm text-gray-600">
                    <span>Sous-total ({items.reduce((s, i) => s + i.quantity, 0)} articles)</span>
                    <span>{subtotal.toFixed(2)} TND</span>
                  </div>
                  <div className="flex justify-between font-dm text-sm text-gray-600">
                    <span>Livraison</span>
                    <span className={shipping === 0 ? 'text-green-600 font-medium' : ''}>
                      {shipping === 0 ? 'Gratuite 🎉' : `${shipping.toFixed(2)} TND`}
                    </span>
                  </div>
                  <div className="border-t border-gray-200 pt-3 flex justify-between font-dm font-semibold text-noir">
                    <span>Total</span>
                    <span>{total.toFixed(2)} TND</span>
                  </div>
                </div>

                <Link href="/commande" className="btn-rose w-full block text-center py-3">
                  Passer la commande
                </Link>

                <div className="mt-4 flex items-center justify-center gap-2 text-gray-400">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                  <span className="font-dm text-xs">Paiement sécurisé à la livraison</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
