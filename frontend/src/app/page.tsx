import React from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import Image from 'next/image';
import BestsellersSection from '@/components/BestsellersSection';

// Three.js ne peut pas être rendu côté serveur
const Hero3D = dynamic(() => import('@/components/Hero3D'), { ssr: false });

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* ====== HERO APPLE-STYLE ====== */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-[#faf8f5]">
        {/* Fond dégradé chaud subtil */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#f8f3ec] via-[#faf8f5] to-white pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full pt-24 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Texte */}
            <div className="order-2 lg:order-1">
              <p className="inline-flex items-center gap-2 font-dm text-xs font-medium uppercase tracking-[0.2em] text-[#a0825a] mb-6">
                <span className="w-6 h-px bg-[#a0825a]" />
                Collection Printemps 2026
              </p>
              <h1
                className="font-playfair text-[52px] sm:text-[64px] lg:text-[72px] font-light text-[#1d1d1f] leading-[1.05] mb-6"
                style={{ letterSpacing: '-0.03em' }}
              >
                L&apos;élégance<br />
                <em className="italic text-[#a0825a]">à portée</em><br />
                de main.
              </h1>
              <p className="font-dm text-base text-[#6e6e73] leading-relaxed mb-8 max-w-md" style={{ letterSpacing: '-0.01em' }}>
                Cosmétiques de luxe soigneusement sélectionnés pour sublimer votre beauté naturelle. Livrés directement chez vous en Tunisie.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/boutique" className="btn-brown">
                  Découvrir la collection
                </Link>
                <Link href="/a-propos" className="btn-outline">
                  Notre histoire
                </Link>
              </div>

              {/* Stats */}
              <div className="flex gap-8 mt-12 pt-8 border-t border-[rgba(0,0,0,0.06)]">
                {[
                  { val: '500+', label: 'Commandes / mois' },
                  { val: '24h', label: 'Délai livraison' },
                  { val: '98%', label: 'Clients satisfaits' }
                ].map(s => (
                  <div key={s.label}>
                    <p className="font-playfair text-2xl font-medium text-[#1d1d1f]">{s.val}</p>
                    <p className="font-dm text-xs text-[#aeaeb2] mt-0.5">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Image produit hero */}
            <div className="order-1 lg:order-2 relative">
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl shadow-[#a0825a]/10">
                <Image
                  src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=90"
                  alt="Collection mybeauty.tn"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  priority
                />
                {/* Overlay léger */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
              </div>

              {/* Floating card */}
              <div
                className="absolute -bottom-4 -left-4 sm:-left-8 bg-white rounded-2xl px-5 py-4 shadow-xl shadow-black/8"
                style={{ backdropFilter: 'blur(20px)' }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl overflow-hidden relative flex-shrink-0 bg-[#f5f0e8]">
                    <Image
                      src="https://images.unsplash.com/photo-1541643600914-78b084683702?auto=format&fit=crop&w=80&q=80"
                      alt="Parfum Jasmin"
                      fill className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-dm text-xs font-semibold text-[#1d1d1f]">Bestseller</p>
                    <p className="font-dm text-xs text-[#6e6e73]">Jasmin de Carthage — 145 TND</p>
                  </div>
                  <div className="ml-2 text-[#a0825a]">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Badge flottant */}
              <div className="absolute -top-3 -right-3 sm:-right-6 bg-[#a0825a] text-white rounded-2xl px-4 py-2.5 shadow-lg">
                <p className="font-dm text-xs font-semibold tracking-wide">Livraison</p>
                <p className="font-dm text-[10px] text-white/80">Partout en Tunisie</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce-gentle">
          <div className="w-px h-8 bg-gradient-to-b from-[#c8a882] to-transparent" />
        </div>
      </section>

      {/* ====== CATÉGORIES APPLE-STYLE ====== */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="text-center mb-14">
            <p className="font-dm text-xs font-medium uppercase tracking-[0.2em] text-[#a0825a] mb-3">Nos univers</p>
            <h2 className="font-playfair text-4xl md:text-5xl font-light text-[#1d1d1f]" style={{ letterSpacing: '-0.02em' }}>
              Explorez la collection
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/boutique?category=${cat.slug}`}
                className="group relative overflow-hidden rounded-2xl aspect-[3/4] bg-[#f5f0e8] block"
              >
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 640px) 50vw, 20vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="font-dm text-sm font-medium text-white">{cat.name}</p>
                  <p className="font-dm text-xs text-white/60 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    Explorer →
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ====== BESTSELLERS ====== */}
      <BestsellersSection />

      {/* ====== FEATURE / BRAND STRIP ====== */}
      <section className="bg-[#1d1d1f] py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <p className="font-dm text-xs font-medium uppercase tracking-[0.2em] text-[#c8a882] mb-4">Pourquoi mybeauty.tn</p>
              <h2 className="font-playfair text-4xl md:text-5xl font-light text-white mb-6" style={{ letterSpacing: '-0.02em' }}>
                La beauté tunisienne<br />
                <em className="italic text-[#c8a882]">mérite le luxe.</em>
              </h2>
              <p className="font-dm text-base text-white/50 leading-relaxed mb-8">
                Chaque produit est soigneusement sourcé, authentique, et livré à votre porte en 24 à 48 heures. Parce que vous le méritez.
              </p>
              <Link href="/a-propos" className="btn-outline-white">
                Découvrir notre histoire
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {values.map(v => (
                <div key={v.title} className="bg-white/5 rounded-2xl p-5 hover:bg-white/8 transition-colors">
                  <div className="text-[#c8a882] mb-3">{v.icon}</div>
                  <h3 className="font-dm text-sm font-semibold text-white mb-1">{v.title}</h3>
                  <p className="font-dm text-xs text-white/40 leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ====== NEWSLETTER ====== */}
      <section className="bg-[#faf8f5] py-24">
        <div className="max-w-lg mx-auto px-5 text-center">
          <p className="font-dm text-xs font-medium uppercase tracking-[0.2em] text-[#a0825a] mb-3">Restez informée</p>
          <h2 className="font-playfair text-3xl font-light text-[#1d1d1f] mb-3" style={{ letterSpacing: '-0.02em' }}>
            Rejoignez la communauté
          </h2>
          <p className="font-dm text-sm text-[#6e6e73] mb-8 leading-relaxed">
            Recevez en avant-première nos nouvelles collections, offres exclusives et conseils beauté personnalisés.
          </p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="votre@email.com"
              className="flex-1 bg-white border border-[rgba(0,0,0,0.1)] rounded-full text-[#1d1d1f] font-dm text-sm px-5 py-3 outline-none focus:border-[#a0825a] transition-colors placeholder-[#aeaeb2]"
            />
            <button className="btn-brown whitespace-nowrap px-5 py-3">
              S&apos;abonner
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

// ---- Données ----
const categories = [
  {
    slug: 'visage',
    name: 'Soins Visage',
    image: 'https://images.unsplash.com/photo-1556228720-da2f08bf9c06?auto=format&fit=crop&w=600&q=80'
  },
  {
    slug: 'levres',
    name: 'Lèvres',
    image: 'https://images.unsplash.com/photo-1586495777744-4e6232bf2aeb?auto=format&fit=crop&w=600&q=80'
  },
  {
    slug: 'yeux',
    name: 'Yeux',
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=600&q=80'
  },
  {
    slug: 'parfums',
    name: 'Parfums',
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683702?auto=format&fit=crop&w=600&q=80'
  },
  {
    slug: 'soins',
    name: 'Soins Corps',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80'
  }
];

const values = [
  {
    title: 'Authentiques',
    desc: '100 % originaux, sourcés directement.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    )
  },
  {
    title: 'Livraison 24h',
    desc: 'Partout en Tunisie, à votre porte.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    )
  },
  {
    title: 'Prix justes',
    desc: 'Le luxe accessible, sans compromis.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    )
  },
  {
    title: 'Service humain',
    desc: 'Une équipe à votre écoute, toujours.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    )
  }
];


