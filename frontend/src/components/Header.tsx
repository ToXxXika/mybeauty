'use client';
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function Header() {
  const { totalItems, openDrawer } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-white/90 backdrop-blur-xl' : 'bg-white/70 backdrop-blur-sm'
      }`}
      style={{
        borderBottom: scrolled ? '1px solid rgba(0,0,0,0.06)' : '1px solid transparent',
        boxShadow: scrolled ? '0 1px 24px rgba(0,0,0,0.04)' : 'none'
      }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-16 md:h-[68px]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-0.5 group flex-shrink-0">
            <span className="font-playfair italic text-[22px] text-[#1d1d1f] group-hover:text-[#a0825a] transition-colors duration-300">
              my beauty
            </span>
            <span className="font-playfair font-semibold text-[22px] text-[#a0825a]">.tn</span>
          </Link>

          {/* Navigation desktop */}
          <nav className="hidden md:flex items-center gap-8">
            {[
              { href: '/boutique', label: 'Boutique' },
              { href: '/boutique?badge=Nouveau', label: 'Nouveautés' },
              { href: '/a-propos', label: 'À propos' }
            ].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="font-dm text-sm text-[#1d1d1f]/70 hover:text-[#1d1d1f] transition-colors duration-200"
                style={{ letterSpacing: '-0.01em' }}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Actions droite */}
          <div className="flex items-center gap-0.5">
            {/* Recherche */}
            <div className="hidden md:flex items-center">
              <div
                className={`flex items-center overflow-hidden transition-all duration-300 ${
                  searchOpen ? 'w-44 border-b border-[rgba(0,0,0,0.15)]' : 'w-0'
                }`}
              >
                <input
                  ref={searchRef}
                  type="text"
                  placeholder="Rechercher..."
                  onBlur={() => setSearchOpen(false)}
                  className="w-full bg-transparent font-dm text-sm text-[#1d1d1f] placeholder-[#aeaeb2] outline-none py-1 px-2"
                />
              </div>
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2.5 text-[#1d1d1f]/50 hover:text-[#1d1d1f] rounded-full hover:bg-black/5 transition-all duration-200"
                aria-label="Rechercher"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                </svg>
              </button>
            </div>

            {/* Panier */}
            <button
              onClick={openDrawer}
              className="relative p-2.5 text-[#1d1d1f]/50 hover:text-[#1d1d1f] rounded-full hover:bg-black/5 transition-all duration-200"
              aria-label="Panier"
            >
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              {totalItems > 0 && (
                <span className="absolute top-1 right-1 bg-[#a0825a] text-white text-[9px] font-dm font-bold min-w-[17px] h-[17px] rounded-full flex items-center justify-center px-0.5">
                  {totalItems > 9 ? '9+' : totalItems}
                </span>
              )}
            </button>

            {/* Burger mobile */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2.5 text-[#1d1d1f]/50 hover:text-[#1d1d1f] rounded-full hover:bg-black/5 transition-all duration-200"
              aria-label="Menu"
            >
              {menuOpen ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <line x1="3" y1="7" x2="21" y2="7" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="17" x2="21" y2="17" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Menu mobile */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-black/5 animate-slide-up">
          <nav className="flex flex-col px-6 py-6 gap-5">
            {[
              { href: '/boutique', label: 'Boutique' },
              { href: '/boutique?badge=Nouveau', label: 'Nouveautés' },
              { href: '/a-propos', label: 'À propos' }
            ].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="font-dm text-base text-[#1d1d1f] hover:text-[#a0825a] transition-colors"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

