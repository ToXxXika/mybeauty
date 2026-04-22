'use client';
import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get('orderNumber') || 'MB-000000-000';
  const total = searchParams.get('total') || '0.00';
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Animation confettis dorés
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#d4a853', '#e8b4cb', '#fdf6f0', '#e8c97a', '#ffffff'];
    const particles: {
      x: number; y: number; vx: number; vy: number;
      size: number; color: string; alpha: number; rotation: number; rotSpeed: number;
    }[] = [];

    // Créer 80 confettis
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: -Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 3,
        vy: Math.random() * 3 + 1.5,
        size: Math.random() * 8 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.8 + 0.2,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.1
      });
    }

    let frame = 0;
    let animId: number;

    function animate() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      frame++;

      particles.forEach(p => {
        p.y += p.vy;
        p.x += p.vx;
        p.rotation += p.rotSpeed;
        if (p.y > canvas.height) {
          p.y = -20;
          p.x = Math.random() * canvas.width;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        ctx.restore();
      });

      if (frame < 300) {
        animId = requestAnimationFrame(animate);
      }
    }

    animate();
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="pt-20 min-h-screen flex items-center justify-center relative overflow-hidden bg-creme">
      {/* Canvas confettis */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-10"
      />

      {/* Contenu */}
      <div className="relative z-20 max-w-lg mx-auto px-4 text-center animate-slide-up">
        {/* Icône succès */}
        <div className="w-20 h-20 bg-or/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#d4a853" strokeWidth="1.5">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>

        <p className="font-dm text-xs uppercase tracking-widest text-or mb-3">Commande confirmée</p>
        <h1 className="font-playfair text-4xl font-light text-noir mb-3">
          Merci pour votre commande ! ✨
        </h1>
        <p className="font-dm text-sm text-gray-500 leading-relaxed mb-6">
          Votre commande a été reçue avec succès. Notre équipe va la préparer et vous livrer dans les plus brefs délais.
        </p>

        {/* Numéro de commande */}
        <div className="bg-[#f8f0eb] border border-or/20 p-6 mb-6">
          <p className="font-dm text-xs uppercase tracking-widest text-gray-400 mb-2">Numéro de commande</p>
          <p className="font-playfair text-2xl font-medium text-or">{orderNumber}</p>
          <p className="font-dm text-sm text-gray-500 mt-1">Montant total : <span className="font-medium text-noir">{total} TND</span></p>
        </div>

        {/* Informations livraison */}
        <div className="bg-white border border-gray-100 p-5 mb-8 text-left space-y-3">
          <div className="flex items-center gap-3">
            <div className="text-or">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="1" y="3" width="15" height="13" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                <circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" />
              </svg>
            </div>
            <div>
              <p className="font-dm text-xs font-medium text-noir">Livraison à domicile</p>
              <p className="font-dm text-xs text-gray-400">Délai estimé : 24 à 48 heures</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-or">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 15a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 4.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 11a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 19z" />
              </svg>
            </div>
            <div>
              <p className="font-dm text-xs font-medium text-noir">Paiement à la livraison</p>
              <p className="font-dm text-xs text-gray-400">En espèces à la réception</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-or">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </div>
            <div>
              <p className="font-dm text-xs font-medium text-noir">Service client</p>
              <p className="font-dm text-xs text-gray-400">+216 71 000 000 — Lun-Sam 9h-18h</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/" className="btn-primary text-xs">
            Retour à l&apos;accueil
          </Link>
          <Link href="/boutique" className="btn-outline text-xs">
            Continuer mes achats
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function ConfirmationPage() {
  return (
    <Suspense fallback={<div className="pt-20 flex items-center justify-center h-64"><div className="font-playfair text-or">Chargement...</div></div>}>
      <ConfirmationContent />
    </Suspense>
  );
}
