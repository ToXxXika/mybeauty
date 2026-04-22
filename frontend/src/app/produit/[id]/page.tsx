'use client';
import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Product, Review } from '@/types';
import { fetchProductById, fetchProducts } from '@/lib/api';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/context/ToastContext';
import ProductCard from '@/components/ProductCard';
import ProductImage from '@/components/ProductImage';

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const { addItem, openDrawer } = useCart();
  const { showToast } = useToast();

  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedVariant, setSelectedVariant] = useState<string | undefined>();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'ingredients' | 'avis'>('description');

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetchProductById(id)
      .then(data => {
        setProduct(data);
        setSelectedVariant(data.variants?.[0]?.name);
        // Charger produits similaires
        return fetchProducts(data.category);
      })
      .then(all => setRelated(all.filter(p => p.id !== id).slice(0, 4)))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  function handleAddToCart() {
    if (!product) return;
    for (let i = 0; i < quantity; i++) {
      addItem(product, selectedVariant);
    }
    showToast(`${product.name} ajouté au panier !`);
    openDrawer();
  }

  if (loading) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="font-playfair text-or text-xl animate-pulse">Chargement...</div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="pt-20 min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="font-playfair text-2xl text-gray-400">Produit introuvable</p>
        <Link href="/boutique" className="btn-primary text-xs">Retour à la boutique</Link>
      </div>
    );
  }

  const reviews: Review[] = product.reviews || [];
  const avgRating = reviews.length > 0
    ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length
    : 0;

  return (
    <div className="pt-20">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
        <nav className="flex items-center gap-2 font-dm text-xs text-gray-400">
          <Link href="/" className="hover:text-noir transition-colors">Accueil</Link>
          <span>/</span>
          <Link href="/boutique" className="hover:text-noir transition-colors">Boutique</Link>
          <span>/</span>
          <span className="text-noir">{product.name}</span>
        </nav>
      </div>

      {/* Produit principal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Galerie */}
          <div className="space-y-4">
            {/* Image principale */}
            <div className="relative bg-[#f5f0e8] aspect-square rounded-3xl overflow-hidden">
              <ProductImage product={product} fill sizes="(max-width: 1024px) 100vw, 50vw" />
              {product.badge && (
                <span className={product.badge === 'Nouveau' ? 'badge-new' : 'badge-best'}>
                  {product.badge}
                </span>
              )}
            </div>
            {/* Miniatures (3 vues simulées) */}
            <div className="grid grid-cols-3 gap-3">
              {[1, 2, 3].map(i => (
                <div
                  key={i}
                  className={`relative bg-[#f5f0e8] aspect-square rounded-xl overflow-hidden cursor-pointer border-2 transition-colors ${
                    i === 1 ? 'border-[#a0825a]' : 'border-transparent hover:border-[#c8a882]'
                  }`}
                >
                  <ProductImage product={product} fill sizes="120px" className={i !== 1 ? 'opacity-60' : ''} />
                </div>
              ))}
            </div>
          </div>

          {/* Informations produit */}
          <div className="flex flex-col">
            <p className="font-dm text-xs font-medium uppercase tracking-[0.15em] text-[#a0825a] mb-2">
              {categoryLabel(product.category)}
            </p>
            <h1 className="font-playfair text-3xl md:text-4xl font-medium text-[#1d1d1f] mb-3">
              {product.name}
            </h1>

            {/* Note */}
            {reviews.length > 0 && (
              <div className="flex items-center gap-2 mb-4">
                <Stars rating={avgRating} />
                <span className="font-dm text-xs text-gray-400">
                  ({reviews.length} avis)
                </span>
              </div>
            )}

            {/* Prix */}
            <p className="font-playfair text-3xl font-medium text-[#1d1d1f] mb-6">
              {product.price.toFixed(2)}{' '}
              <span className="text-[#a0825a] text-xl font-dm">TND</span>
            </p>

            {/* Variantes */}
            {product.variants && product.variants.length > 0 && (
              <div className="mb-6">
                <p className="font-dm text-xs uppercase tracking-wider text-gray-500 mb-3">
                  Teinte / Taille : <span className="text-noir font-medium">{selectedVariant}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map(v => (
                    <button
                      key={v.name}
                      onClick={() => setSelectedVariant(v.name)}
                      title={v.name}
                      className={`relative w-8 h-8 rounded-full border-2 transition-all duration-200 ${
                        selectedVariant === v.name
                          ? 'border-[#1d1d1f] scale-110 shadow-md'
                          : 'border-transparent hover:border-[#c8a882]'
                      }`}
                      style={{ backgroundColor: v.color }}
                    >
                      {selectedVariant === v.name && (
                        <span className="absolute inset-0 flex items-center justify-center">
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantité */}
            <div className="flex items-center gap-4 mb-6">
              <p className="font-dm text-xs uppercase tracking-wider text-gray-500">Quantité</p>
              <div className="flex items-center border border-gray-200">
                <button
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center text-noir hover:bg-gray-50 transition-colors font-dm text-lg"
                >
                  −
                </button>
                <span className="w-12 text-center font-dm text-sm">{quantity}</span>
                <button
                  onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                  className="w-10 h-10 flex items-center justify-center text-noir hover:bg-gray-50 transition-colors font-dm text-lg"
                >
                  +
                </button>
              </div>
              <p className="font-dm text-xs text-gray-400">{product.stock} en stock</p>
            </div>

            {/* Bouton panier */}
            <button
              onClick={handleAddToCart}
              className="btn-rose w-full mb-3 py-4 text-sm"
            >
              Ajouter au panier — {(product.price * quantity).toFixed(2)} TND
            </button>

            <div className="flex items-center gap-2 justify-center mb-8">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gray-400">
                <rect x="1" y="3" width="15" height="13" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                <circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" />
              </svg>
              <span className="font-dm text-xs text-gray-400">Livraison à domicile — Paiement à la livraison</span>
            </div>

            {/* Tabs */}
            <div className="border-t border-gray-100">
              <div className="flex gap-6 pt-4 mb-4">
                {(['description', 'ingredients', 'avis'] as const).map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`font-dm text-xs uppercase tracking-wider pb-2 border-b-2 transition-colors ${
                      activeTab === tab
                        ? 'border-noir text-noir'
                        : 'border-transparent text-gray-400 hover:text-noir'
                    }`}
                  >
                    {tab === 'description' ? 'Description' : tab === 'ingredients' ? 'Ingrédients' : `Avis (${reviews.length})`}
                  </button>
                ))}
              </div>

              {activeTab === 'description' && (
                <div className="animate-fade-in">
                  <p className="font-dm text-sm text-gray-600 leading-relaxed mb-4">{product.description}</p>
                  {product.instructions && (
                    <>
                      <p className="font-dm text-xs uppercase tracking-wider text-noir mb-2">Mode d&apos;emploi</p>
                      <p className="font-dm text-sm text-gray-600 leading-relaxed">{product.instructions}</p>
                    </>
                  )}
                </div>
              )}

              {activeTab === 'ingredients' && (
                <div className="animate-fade-in">
                  {product.ingredients ? (
                    <p className="font-dm text-xs text-gray-500 leading-relaxed">{product.ingredients}</p>
                  ) : (
                    <p className="font-dm text-sm text-gray-400">Informations non disponibles.</p>
                  )}
                </div>
              )}

              {activeTab === 'avis' && (
                <div className="space-y-4 animate-fade-in">
                  {reviews.length === 0 ? (
                    <p className="font-dm text-sm text-gray-400">Aucun avis pour ce produit.</p>
                  ) : (
                    reviews.map(review => (
                      <div key={review.id} className="border-b border-gray-50 pb-4">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-dm text-sm font-medium text-noir">{review.author}</span>
                          <span className="font-dm text-xs text-gray-400">{new Date(review.date).toLocaleDateString('fr-FR')}</span>
                        </div>
                        <Stars rating={review.rating} />
                        <p className="font-dm text-sm text-gray-600 mt-2">{review.comment}</p>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Vous aimerez aussi */}
      {related.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-gray-100">
          <div className="text-center mb-8">
            <h2 className="font-playfair text-2xl font-medium text-noir">Vous aimerez aussi</h2>
            <div className="w-12 h-px bg-or mx-auto mt-3" />
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map(i => (
        <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill={i <= Math.round(rating) ? '#d4a853' : 'none'} stroke="#d4a853" strokeWidth="1.5">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  );
}

function categoryLabel(cat: string): string {
  const labels: Record<string, string> = {
    visage: 'Soins Visage', levres: 'Lèvres', yeux: 'Yeux', parfums: 'Parfums', soins: 'Soins Corps'
  };
  return labels[cat] || cat;
}
