'use client';
// Images produits réelles depuis Unsplash
import React from 'react';
import Image from 'next/image';
import { Product } from '@/types';

// Mapping produit ID → photo Unsplash
const PRODUCT_PHOTOS: Record<string, string> = {
  '1':  'https://images.unsplash.com/photo-1556228720-da2f08bf9c06?auto=format&fit=crop&w=800&q=80',
  '2':  'https://images.unsplash.com/photo-1586495777744-4e6232bf2aeb?auto=format&fit=crop&w=800&q=80',
  '3':  'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80',
  '4':  'https://images.unsplash.com/photo-1541643600914-78b084683702?auto=format&fit=crop&w=800&q=80',
  '5':  'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80',
  '6':  'https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?auto=format&fit=crop&w=800&q=80',
  '7':  'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80',
  '8':  'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=800&q=80',
  '9':  'https://images.unsplash.com/photo-1557170334-a9632e77c6e4?auto=format&fit=crop&w=800&q=80',
  '10': 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=800&q=80',
  '11': 'https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=800&q=80',
  '12': 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=800&q=80'
};

// Fallbacks par catégorie si l'ID n'est pas connu
const CATEGORY_FALLBACKS: Record<string, string> = {
  visage:  'https://images.unsplash.com/photo-1556228720-da2f08bf9c06?auto=format&fit=crop&w=800&q=80',
  levres:  'https://images.unsplash.com/photo-1586495777744-4e6232bf2aeb?auto=format&fit=crop&w=800&q=80',
  yeux:    'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80',
  parfums: 'https://images.unsplash.com/photo-1541643600914-78b084683702?auto=format&fit=crop&w=800&q=80',
  soins:   'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80'
};

interface ProductImageProps {
  product: Product;
  className?: string;
  fill?: boolean;
  sizes?: string;
  priority?: boolean;
}

export default function ProductImage({
  product,
  className = '',
  fill = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
  priority = false
}: ProductImageProps) {
  const src = PRODUCT_PHOTOS[product.id] || CATEGORY_FALLBACKS[product.category] || PRODUCT_PHOTOS['1'];

  if (fill) {
    return (
      <Image
        src={src}
        alt={product.name}
        fill
        sizes={sizes}
        priority={priority}
        className={`object-cover ${className}`}
      />
    );
  }

  return (
    <div className={`relative w-full h-full ${className}`}>
      <Image
        src={src}
        alt={product.name}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    </div>
  );
}



