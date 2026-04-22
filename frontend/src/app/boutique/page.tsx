'use client';
import React, { useState, useEffect, useCallback } from 'react';
import { Product, CategoryFilter } from '@/types';
import { fetchProducts } from '@/lib/api';
import ProductCard from '@/components/ProductCard';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

const CATEGORIES: { value: CategoryFilter; label: string }[] = [
  { value: 'tous', label: 'Tous' },
  { value: 'visage', label: 'Soins Visage' },
  { value: 'levres', label: 'Lèvres' },
  { value: 'yeux', label: 'Yeux' },
  { value: 'parfums', label: 'Parfums' },
  { value: 'soins', label: 'Soins Corps' }
];

function BoutiqueContent() {
  const searchParams = useSearchParams();
  const initialCategory = (searchParams.get('category') as CategoryFilter) || 'tous';

  const [products, setProducts] = useState<Product[]>([]);
  const [filtered, setFiltered] = useState<Product[]>([]);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>(initialCategory);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc'>('default');

  useEffect(() => {
    setLoading(true);
    fetchProducts()
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const applyFilters = useCallback(() => {
    let result = [...products];
    if (activeCategory !== 'tous') {
      result = result.filter(p => p.category === activeCategory);
    }
    if (sortBy === 'price-asc') result.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') result.sort((a, b) => b.price - a.price);
    setFiltered(result);
  }, [products, activeCategory, sortBy]);

  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  return (
    <div className="pt-20">
      {/* En-tête page */}
      <div className="bg-[#faf8f5] py-20 text-center">
        <p className="font-dm text-xs font-medium uppercase tracking-[0.2em] text-[#a0825a] mb-3">mybeauty.tn</p>
        <h1 className="font-playfair text-4xl md:text-5xl font-light text-[#1d1d1f]" style={{ letterSpacing: '-0.02em' }}>La Boutique</h1>
        <p className="font-dm text-sm text-[#6e6e73] mt-4">
          {products.length} produits sélectionnés avec soin
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Filtres & Tri */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
          {/* Catégories */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(cat => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`font-dm text-xs uppercase tracking-wider px-4 py-2 rounded-full transition-all duration-200 ${
                  activeCategory === cat.value
                    ? 'bg-[#1d1d1f] text-white'
                    : 'border border-[rgba(0,0,0,0.1)] text-[#6e6e73] hover:border-[#1d1d1f] hover:text-[#1d1d1f]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Tri */}
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value as typeof sortBy)}
            className="font-dm text-xs border border-[rgba(0,0,0,0.1)] rounded-xl px-4 py-2 bg-white text-[#6e6e73] focus:outline-none focus:border-[#a0825a]"
          >
            <option value="default">Trier par défaut</option>
            <option value="price-asc">Prix croissant</option>
            <option value="price-desc">Prix décroissant</option>
          </select>
        </div>

        {/* Grille produits */}
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="aspect-[3/4] skeleton rounded-2xl" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="font-playfair text-2xl text-gray-300 mb-3">Aucun produit trouvé</p>
            <button onClick={() => setActiveCategory('tous')} className="btn-outline text-xs">
              Voir tous les produits
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filtered.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* Résultats */}
        {!loading && filtered.length > 0 && (
          <p className="font-dm text-xs text-gray-400 text-center mt-10">
            {filtered.length} produit{filtered.length !== 1 ? 's' : ''} affiché{filtered.length !== 1 ? 's' : ''}
          </p>
        )}
      </div>
    </div>
  );
}

export default function BoutiquePage() {
  return (
    <Suspense fallback={<div className="pt-20 flex items-center justify-center h-64"><div className="font-playfair text-or">Chargement...</div></div>}>
      <BoutiqueContent />
    </Suspense>
  );
}
