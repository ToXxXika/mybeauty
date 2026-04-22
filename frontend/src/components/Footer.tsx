import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#faf8f5] border-t border-[rgba(0,0,0,0.06)]">
      {/* Bandeau services */}
      <div className="border-b border-[rgba(0,0,0,0.06)]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12">
            {[
              { icon: <TruckIcon />, text: 'Livraison partout en Tunisie' },
              { icon: <WalletIcon />, text: 'Paiement à la livraison' },
              { icon: <ShieldIcon />, text: 'Produits 100 % authentiques' }
            ].map(({ icon, text }) => (
              <span key={text} className="flex items-center gap-2 font-dm text-xs text-[#6e6e73]">
                <span className="text-[#a0825a]">{icon}</span>
                {text}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Corps */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-0.5 mb-5">
              <span className="font-playfair italic text-xl text-[#1d1d1f]">my beauty</span>
              <span className="font-playfair font-semibold text-xl text-[#a0825a]">.tn</span>
            </Link>
            <p className="font-dm text-sm text-[#6e6e73] leading-relaxed mb-6">
              L&apos;élégance à portée de main — cosmétiques de luxe livrés en Tunisie.
            </p>
            <div className="flex items-center gap-3">
              {[
                { label: 'Instagram', icon: <InstagramIcon /> },
                { label: 'Facebook', icon: <FacebookIcon /> },
                { label: 'TikTok', icon: <TikTokIcon /> }
              ].map(({ label, icon }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-[rgba(0,0,0,0.05)] flex items-center justify-center text-[#6e6e73] hover:bg-[#a0825a] hover:text-white transition-all duration-200"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Boutique */}
          <div>
            <h4 className="font-dm text-xs font-semibold uppercase tracking-widest text-[#1d1d1f] mb-4">Boutique</h4>
            <ul className="space-y-3">
              {[
                { href: '/boutique', label: 'Tous les produits' },
                { href: '/boutique?category=visage', label: 'Soins Visage' },
                { href: '/boutique?category=levres', label: 'Lèvres' },
                { href: '/boutique?category=yeux', label: 'Yeux' },
                { href: '/boutique?category=parfums', label: 'Parfums' },
                { href: '/boutique?category=soins', label: 'Soins Corps' }
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="font-dm text-sm text-[#6e6e73] hover:text-[#1d1d1f] transition-colors duration-150">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* À propos */}
          <div>
            <h4 className="font-dm text-xs font-semibold uppercase tracking-widest text-[#1d1d1f] mb-4">À propos</h4>
            <ul className="space-y-3">
              {[
                { href: '/a-propos', label: 'Notre histoire' },
                { href: '/a-propos#valeurs', label: 'Nos valeurs' },
                { href: '/a-propos#equipe', label: 'Notre équipe' }
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="font-dm text-sm text-[#6e6e73] hover:text-[#1d1d1f] transition-colors duration-150">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-dm text-xs font-semibold uppercase tracking-widest text-[#1d1d1f] mb-4">Service client</h4>
            <ul className="space-y-3">
              <li>
                <p className="font-dm text-xs text-[#aeaeb2] uppercase tracking-wide mb-0.5">Téléphone</p>
                <p className="font-dm text-sm text-[#6e6e73]">+216 71 000 000</p>
              </li>
              <li>
                <p className="font-dm text-xs text-[#aeaeb2] uppercase tracking-wide mb-0.5">Email</p>
                <p className="font-dm text-sm text-[#6e6e73]">contact@mybeauty.tn</p>
              </li>
              <li>
                <p className="font-dm text-xs text-[#aeaeb2] uppercase tracking-wide mb-0.5">Horaires</p>
                <p className="font-dm text-sm text-[#6e6e73]">Lun–Sam : 9h–18h</p>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-[rgba(0,0,0,0.06)]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-dm text-xs text-[#aeaeb2]">
            © 2025 mybeauty.tn — Tunisie. Tous droits réservés.
          </p>
          <Link href="/admin" className="font-dm text-xs text-[#aeaeb2] hover:text-[#6e6e73] transition-colors">
            Administration
          </Link>
        </div>
      </div>
    </footer>
  );
}

function TruckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="1" y="3" width="15" height="13" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
      <circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" />
    </svg>
  );
}
function WalletIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" /><path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
      <path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
    </svg>
  );
}
function ShieldIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}
function InstagramIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="5" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  );
}
function FacebookIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}
function TikTokIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}



