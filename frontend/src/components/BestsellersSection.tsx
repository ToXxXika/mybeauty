'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Product } from '@/types';
import { fetchProducts } from '@/lib/api';
import ProductCard from './ProductCard';

export default function BestsellersSection() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetchProducts()
      .then(all => setProducts(all.filter(p => p.badge === 'Bestseller').slice(0, 4)))
      .catch(() => {});
  }, []);

  if (products.length === 0) return null;

  return (
    <section className="bg-[#faf8f5] py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center mb-14">
          <p className="font-dm text-xs font-medium uppercase tracking-[0.2em] text-[#a0825a] mb-3">Coups de cœur</p>
          <h2 className="font-playfair text-4xl md:text-5xl font-light text-[#1d1d1f]" style={{ letterSpacing: '-0.02em' }}>Nos bestsellers</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>

        <div className="text-center mt-12">
          <Link href="/boutique" className="btn-outline inline-block">
            Voir toute la collection
          </Link>
        </div>
      </div>
    </section>
  );
}
