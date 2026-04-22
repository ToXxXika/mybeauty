import React from 'react';

export default function AProposPage() {
  return (
    <div className="pt-20">
      {/* Hero À propos */}
      <div className="relative bg-[#faf8f5] py-28 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#f5ede2] via-[#faf8f5] to-white pointer-events-none" />
        <div className="relative z-10 max-w-2xl mx-auto px-4">
          <p className="font-dm text-xs font-medium uppercase tracking-[0.2em] text-[#a0825a] mb-4">Notre histoire</p>
          <h1 className="font-playfair text-5xl sm:text-6xl font-light text-[#1d1d1f] mb-6" style={{ letterSpacing: '-0.02em' }}>
            Née de la passion<br />
            <em className="italic text-[#a0825a]">tunisienne</em>
          </h1>
          <p className="font-dm text-base text-[#6e6e73] leading-relaxed max-w-lg mx-auto">
            mybeauty.tn est née d&apos;une conviction simple : chaque femme mérite accès à des cosmétiques de qualité, livrés à sa porte, partout en Tunisie.
          </p>
        </div>
      </div>

      {/* Histoire */}
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Illustration */}
          <div className="bg-[#f8f0eb] aspect-square flex items-center justify-center">
            <svg viewBox="0 0 300 300" width="250" height="250" fill="none">
              {/* Carte Tunisie stylisée */}
              <path d="M150 50 C160 55 170 65 175 80 C180 95 178 110 170 120 C165 130 160 135 158 145 C156 155 162 165 158 175 C155 185 148 192 142 198 C136 204 128 208 120 205 C112 202 108 194 105 186 C102 178 104 168 100 160 C96 152 88 148 85 140 C82 132 84 122 88 114 C92 106 100 100 105 92 C110 84 112 74 118 66 C124 58 132 52 140 50 Z" fill="#e8b4cb" opacity="0.3" />
              <path d="M150 50 C160 55 170 65 175 80" stroke="#d4a853" strokeWidth="1.5" />
              <text x="140" y="140" fontFamily="serif" fontSize="14" fill="#0a0a0a" opacity="0.5" textAnchor="middle">Tunisie</text>
              {/* Points villes */}
              <circle cx="140" cy="80" r="4" fill="#d4a853" />
              <circle cx="130" cy="120" r="3" fill="#e8b4cb" />
              <circle cx="145" cy="160" r="3" fill="#d4a853" />
              <circle cx="120" cy="170" r="2.5" fill="#e8b4cb" />
              {/* Logo central */}
              <text x="140" y="250" fontFamily="Georgia, serif" fontSize="18" fontStyle="italic" fill="#d4a853" textAnchor="middle">my beauty.tn</text>
            </svg>
          </div>

          {/* Texte */}
          <div>
            <p className="font-dm text-xs uppercase tracking-widest text-or mb-4">2021 — Fondation</p>
            <h2 className="font-playfair text-3xl font-light text-noir mb-5">
              Une idée, une mission
            </h2>
            <div className="space-y-4 font-dm text-sm text-gray-600 leading-relaxed">
              <p>
                Tout a commencé dans un appartement de Tunis, avec une frustration partagée par des milliers de femmes tunisiennes : pourquoi les cosmétiques de qualité étaient-ils si difficiles d&apos;accès, si chers, ou introuvables ?
              </p>
              <p>
                En 2021, notre fondatrice Amira Ben Youssef a décidé de créer mybeauty.tn — une boutique en ligne pensée pour la femme tunisienne moderne, qui mérite le meilleur sans compromis.
              </p>
              <p>
                Aujourd&apos;hui, nous livrons plus de 500 commandes par mois à travers toute la Tunisie, avec une promesse qui ne change jamais : <span className="text-noir font-medium">produits authentiques, livraison rapide, service humain.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Valeurs */}
      <section id="valeurs" className="bg-[#faf8f5] py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="font-dm text-xs font-medium uppercase tracking-[0.2em] text-[#a0825a] mb-3">Ce qui nous guide</p>
            <h2 className="font-playfair text-4xl font-light text-[#1d1d1f]" style={{ letterSpacing: '-0.02em' }}>Nos valeurs</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {valeurs.map(v => (
              <div key={v.title} className="bg-white border border-[rgba(0,0,0,0.06)] p-6 text-center rounded-2xl hover:shadow-md transition-shadow">
                <div className="text-[#a0825a] mb-4 flex justify-center">{v.icon}</div>
                <h3 className="font-dm text-base font-semibold text-[#1d1d1f] mb-2">{v.title}</h3>
                <p className="font-dm text-xs text-[#6e6e73] leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Équipe */}
      <section id="equipe" className="py-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="font-dm text-xs uppercase tracking-widest text-or mb-3">Les visages derrière la marque</p>
          <h2 className="font-playfair text-4xl font-light text-noir">Notre équipe</h2>
          <div className="w-16 h-px bg-or mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {equipe.map(member => (
            <div key={member.name} className="text-center group">
              {/* Avatar SVG */}
              <div className="w-28 h-28 mx-auto bg-[#f8f0eb] rounded-full flex items-center justify-center mb-4 overflow-hidden group-hover:scale-105 transition-transform">
                <AvatarSVG initials={member.initials} color={member.color} />
              </div>
              <h3 className="font-playfair text-lg font-medium text-noir">{member.name}</h3>
              <p className="font-dm text-xs text-or uppercase tracking-wider mt-1">{member.role}</p>
              <p className="font-dm text-xs text-gray-400 mt-2 leading-relaxed">{member.quote}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Chiffres */}
      <section className="bg-[#f5f0e8] py-16">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {chiffres.map(c => (
            <div key={c.label}>
              <p className="font-playfair text-4xl font-light text-[#a0825a] mb-1">{c.value}</p>
              <p className="font-dm text-xs uppercase tracking-wider text-[#6e6e73]">{c.label}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function AvatarSVG({ initials, color }: { initials: string; color: string }) {
  return (
    <svg viewBox="0 0 112 112" width="112" height="112">
      <circle cx="56" cy="56" r="56" fill={color} opacity="0.2" />
      <circle cx="56" cy="42" r="18" fill={color} opacity="0.5" />
      <ellipse cx="56" cy="85" rx="26" ry="20" fill={color} opacity="0.4" />
      <text x="56" y="48" textAnchor="middle" fontFamily="Georgia, serif" fontSize="18" fontWeight="500" fill={color}>
        {initials}
      </text>
    </svg>
  );
}

const valeurs = [
  {
    title: 'Authenticité',
    desc: 'Chaque produit est sourcé directement auprès de fournisseurs certifiés. Zéro contrefaçon, garantie totale.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    )
  },
  {
    title: 'Accessibilité',
    desc: 'Des prix justes pour que chaque femme tunisienne puisse s\'offrir le luxe au quotidien.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    )
  },
  {
    title: 'Rapidité',
    desc: 'Votre commande préparée le jour même, livrée sous 24 à 48h dans toute la Tunisie.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    )
  },
  {
    title: 'Proximité',
    desc: 'Un service client humain et chaleureux, disponible pour vous conseiller comme une vraie amie.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    )
  }
];

const equipe = [
  { name: 'Amira Ben Youssef', role: 'Fondatrice & CEO', initials: 'AB', color: '#d4a853', quote: '"La beauté tunisienne mérite la meilleure scène."' },
  { name: 'Sonia Gharbi', role: 'Directrice Beauté', initials: 'SG', color: '#e8b4cb', quote: '"Chaque produit raconte une histoire de soin."' },
  { name: 'Karim Mansour', role: 'Responsable Livraison', initials: 'KM', color: '#8B6914', quote: '"Votre commande, notre priorité absolue."' },
  { name: 'Nour Trabelsi', role: 'Service Client', initials: 'NT', color: '#c994b0', quote: '"Un sourire dans chaque échange."' }
];

const chiffres = [
  { value: '500+', label: 'Commandes / mois' },
  { value: '24h', label: 'Délai livraison' },
  { value: '12', label: 'Villes couvertes' },
  { value: '98%', label: 'Clients satisfaits' }
];
