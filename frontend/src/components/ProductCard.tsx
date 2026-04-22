'use client';
import React from 'react';
import Link from 'next/link';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/context/ToastContext';
import ProductImage from './ProductImage';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem, openDrawer } = useCart();
  const { showToast } = useToast();

  function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    const defaultVariant = product.variants?.[0]?.name;
    addItem(product, defaultVariant);
    showToast(`${product.name} ajouté au panier !`);
    openDrawer();
  }

  return (
    <div className="group cursor-pointer">
      <Link href={`/produit/${product.id}`}>
        {/* Image */}
        <div className="relative overflow-hidden bg-[#f5f0e8] rounded-2xl aspect-[3/4] mb-4">
          <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
            <ProductImage product={product} fill sizes="(max-width: 640px) 50vw, 33vw" />
          </div>

          {/* Badge */}
          {product.badge === 'Nouveau' && (
            <span className="badge-new">Nouveau</span>
          )}
          {product.badge === 'Bestseller' && (
            <span className="badge-best">Bestseller</span>
          )}

          {/* Bouton panier on hover */}
          <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <button
              onClick={handleAddToCart}
              className="w-full bg-white/95 backdrop-blur-sm text-[#1d1d1f] font-dm text-xs font-medium py-2.5 rounded-xl hover:bg-[#1d1d1f] hover:text-white transition-colors duration-200"
            >
              + Ajouter au panier
            </button>
          </div>
        </div>

        {/* Infos */}
        <div className="px-1">
          <p className="font-dm text-[11px] uppercase tracking-widest text-[#aeaeb2] mb-1">
            {categoryLabel(product.category)}
          </p>
          <h3 className="font-dm text-sm font-medium text-[#1d1d1f] mb-1.5 leading-snug">
            {product.name}
          </h3>

          {/* Variantes couleur */}
          {product.variants && product.variants.length > 0 && (
            <div className="flex gap-1.5 mb-2">
              {product.variants.slice(0, 5).map((v) => (
                <span
                  key={v.name}
                  title={v.name}
                  className="w-3.5 h-3.5 rounded-full border border-black/10"
                  style={{ backgroundColor: v.color }}
                />
              ))}
              {product.variants.length > 5 && (
                <span className="font-dm text-[10px] text-[#aeaeb2] self-center">+{product.variants.length - 5}</span>
              )}
            </div>
          )}

          <p className="font-dm text-sm font-medium text-[#1d1d1f]">
            {product.price.toFixed(2)}{' '}
            <span className="text-[#a0825a]">TND</span>
          </p>
        </div>
      </Link>
    </div>
  );
}

function categoryLabel(cat: string): string {
  const labels: Record<string, string> = {
    visage: 'Soins Visage',
    levres: 'Lèvres',
    yeux: 'Yeux',
    parfums: 'Parfums',
    soins: 'Soins Corps'
  };
  return labels[cat] || cat;
}

