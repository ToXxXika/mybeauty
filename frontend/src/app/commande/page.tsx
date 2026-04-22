'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/context/ToastContext';
import { createOrder } from '@/lib/api';
import { CustomerInfo } from '@/types';
import ProductImage from '@/components/ProductImage';

const VILLES_TUNISIE = [
  'Tunis', 'Sfax', 'Sousse', 'Bizerte', 'Kairouan', 'Gabès', 'Ariana', 'Ben Arous',
  'La Manouba', 'Nabeul', 'Zaghouan', 'Béja', 'Jendouba', 'Le Kef', 'Siliana',
  'Monastir', 'Mahdia', 'Sidi Bouzid', 'Kasserine', 'Gafsa', 'Tozeur', 'Kébili', 'Médenine', 'Tataouine'
];

export default function CommandePage() {
  const router = useRouter();
  const { items, totalPrice, clearCart } = useCart();
  const { showToast } = useToast();

  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [customer, setCustomer] = useState<CustomerInfo>({
    firstName: '',
    lastName: '',
    phone: '',
    address: '',
    city: '',
    postalCode: ''
  });
  const [errors, setErrors] = useState<Partial<Record<keyof CustomerInfo, string>>>({});

  const subtotal = totalPrice;
  const shipping = subtotal > 0 && subtotal < 80 ? 7 : 0;
  const total = subtotal + shipping;

  function validate(): boolean {
    const newErrors: typeof errors = {};
    if (!customer.firstName.trim()) newErrors.firstName = 'Prénom requis';
    if (!customer.lastName.trim()) newErrors.lastName = 'Nom requis';
    if (!customer.phone.trim()) {
      newErrors.phone = 'Téléphone requis';
    } else {
      const phoneRegex = /^(\+216|00216)?[2-9]\d{7}$/;
      if (!phoneRegex.test(customer.phone.replace(/\s/g, ''))) {
        newErrors.phone = 'Format invalide (+216XXXXXXXX)';
      }
    }
    if (!customer.address.trim()) newErrors.address = 'Adresse requise';
    if (!customer.city) newErrors.city = 'Ville requise';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleNext() {
    if (validate()) setStep(2);
  }

  async function handleConfirm() {
    if (items.length === 0) {
      showToast('Votre panier est vide', 'error');
      return;
    }
    setSubmitting(true);
    try {
      const order = await createOrder({ items, customer, subtotal, shipping, total });
      clearCart();
      router.push(`/commande/confirmation?orderNumber=${order.orderNumber}&total=${total.toFixed(2)}`);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Erreur lors de la commande';
      showToast(message, 'error');
    } finally {
      setSubmitting(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="pt-20 min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="font-playfair text-2xl text-gray-400">Votre panier est vide</p>
        <a href="/boutique" className="btn-primary text-xs">Aller à la boutique</a>
      </div>
    );
  }

  return (
    <div className="pt-20 min-h-screen">
      {/* En-tête */}
      <div className="bg-[#f8f0eb] py-12 text-center">
        <h1 className="font-playfair text-4xl font-light text-noir">Finaliser ma commande</h1>
        <div className="w-16 h-px bg-or mx-auto mt-4" />
      </div>

      {/* Barre de progression */}
      <div className="max-w-lg mx-auto px-4 pt-8">
        <div className="flex items-center">
          <StepIndicator number={1} active={step === 1} done={step > 1} label="Mes informations" />
          <div className={`flex-1 h-px mx-2 transition-colors ${step > 1 ? 'bg-or' : 'bg-gray-200'}`} />
          <StepIndicator number={2} active={step === 2} done={false} label="Récapitulatif" />
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Formulaire */}
          <div className="lg:col-span-3">
            {step === 1 && (
              <div className="animate-fade-in">
                <h2 className="font-playfair text-2xl font-medium text-noir mb-6">
                  Vos informations de livraison
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="form-label">Prénom *</label>
                    <input
                      type="text"
                      value={customer.firstName}
                      onChange={e => setCustomer(p => ({ ...p, firstName: e.target.value }))}
                      className={`form-input ${errors.firstName ? 'border-red-400' : ''}`}
                      placeholder="Yasmine"
                    />
                    {errors.firstName && <p className="font-dm text-xs text-red-500 mt-1">{errors.firstName}</p>}
                  </div>
                  <div>
                    <label className="form-label">Nom *</label>
                    <input
                      type="text"
                      value={customer.lastName}
                      onChange={e => setCustomer(p => ({ ...p, lastName: e.target.value }))}
                      className={`form-input ${errors.lastName ? 'border-red-400' : ''}`}
                      placeholder="Ben Ali"
                    />
                    {errors.lastName && <p className="font-dm text-xs text-red-500 mt-1">{errors.lastName}</p>}
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label">Numéro de téléphone *</label>
                  <input
                    type="tel"
                    value={customer.phone}
                    onChange={e => setCustomer(p => ({ ...p, phone: e.target.value }))}
                    className={`form-input ${errors.phone ? 'border-red-400' : ''}`}
                    placeholder="+216 XX XXX XXX"
                  />
                  {errors.phone && <p className="font-dm text-xs text-red-500 mt-1">{errors.phone}</p>}
                </div>

                <div className="mb-4">
                  <label className="form-label">Adresse complète *</label>
                  <input
                    type="text"
                    value={customer.address}
                    onChange={e => setCustomer(p => ({ ...p, address: e.target.value }))}
                    className={`form-input ${errors.address ? 'border-red-400' : ''}`}
                    placeholder="15 Rue de la Liberté, Cité..."
                  />
                  {errors.address && <p className="font-dm text-xs text-red-500 mt-1">{errors.address}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="form-label">Ville *</label>
                    <select
                      value={customer.city}
                      onChange={e => setCustomer(p => ({ ...p, city: e.target.value }))}
                      className={`form-input ${errors.city ? 'border-red-400' : ''}`}
                    >
                      <option value="">Sélectionner une ville</option>
                      {VILLES_TUNISIE.map(v => (
                        <option key={v} value={v}>{v}</option>
                      ))}
                    </select>
                    {errors.city && <p className="font-dm text-xs text-red-500 mt-1">{errors.city}</p>}
                  </div>
                  <div>
                    <label className="form-label">Code postal</label>
                    <input
                      type="text"
                      value={customer.postalCode}
                      onChange={e => setCustomer(p => ({ ...p, postalCode: e.target.value }))}
                      className="form-input"
                      placeholder="1000"
                      maxLength={4}
                    />
                  </div>
                </div>

                <button onClick={handleNext} className="btn-rose w-full py-4">
                  Continuer vers le récapitulatif →
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="animate-fade-in">
                <h2 className="font-playfair text-2xl font-medium text-noir mb-6">
                  Récapitulatif de votre commande
                </h2>

                {/* Adresse livraison */}
                <div className="bg-[#f8f0eb] p-5 mb-6">
                  <div className="flex items-center justify-between mb-3">
                    <p className="font-dm text-xs uppercase tracking-widest text-or">Adresse de livraison</p>
                    <button onClick={() => setStep(1)} className="font-dm text-xs text-gray-400 hover:text-noir underline">
                      Modifier
                    </button>
                  </div>
                  <p className="font-dm text-sm text-noir font-medium">
                    {customer.firstName} {customer.lastName}
                  </p>
                  <p className="font-dm text-sm text-gray-500">{customer.phone}</p>
                  <p className="font-dm text-sm text-gray-500">{customer.address}</p>
                  <p className="font-dm text-sm text-gray-500">{customer.city} {customer.postalCode && `— ${customer.postalCode}`}</p>
                </div>

                {/* Articles */}
                <div className="space-y-3 mb-6">
                  {items.map(item => (
                    <div key={`${item.product.id}-${item.variant}`} className="flex items-center gap-4">
                      <div className="w-14 h-16 bg-[#f8f0eb] flex items-center justify-center flex-shrink-0 overflow-hidden">
                        <ProductImage product={item.product} />
                      </div>
                      <div className="flex-1">
                        <p className="font-playfair text-sm font-medium text-noir">{item.product.name}</p>
                        {item.variant && <p className="font-dm text-xs text-gray-400">{item.variant}</p>}
                        <p className="font-dm text-xs text-gray-500">× {item.quantity}</p>
                      </div>
                      <p className="font-dm text-sm font-medium text-noir">
                        {(item.product.price * item.quantity).toFixed(2)} TND
                      </p>
                    </div>
                  ))}
                </div>

                {/* Mode de paiement */}
                <div className="bg-or/10 border border-or/20 p-4 mb-6 flex items-start gap-3">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d4a853" strokeWidth="1.5" className="flex-shrink-0 mt-0.5">
                    <rect x="1" y="3" width="15" height="13" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                    <circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" />
                  </svg>
                  <div>
                    <p className="font-dm text-sm font-medium text-noir">Livraison à domicile</p>
                    <p className="font-dm text-xs text-gray-500 mt-0.5">Paiement en espèces à la réception — 24 à 48h en Tunisie</p>
                  </div>
                </div>

                <button
                  onClick={handleConfirm}
                  disabled={submitting}
                  className="btn-rose w-full py-4 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {submitting ? 'Traitement en cours...' : 'Confirmer ma commande ✨'}
                </button>
              </div>
            )}
          </div>

          {/* Résumé latéral */}
          <div className="lg:col-span-2">
            <div className="bg-[#f8f0eb] p-6 sticky top-24">
              <h3 className="font-playfair text-lg font-medium text-noir mb-4">Votre commande</h3>
              <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
                {items.map(item => (
                  <div key={`${item.product.id}-${item.variant}`} className="flex justify-between font-dm text-sm">
                    <span className="text-gray-600 truncate mr-2">{item.product.name} × {item.quantity}</span>
                    <span className="text-noir flex-shrink-0">{(item.product.price * item.quantity).toFixed(2)} TND</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-200 pt-3 space-y-2">
                <div className="flex justify-between font-dm text-sm text-gray-500">
                  <span>Sous-total</span><span>{subtotal.toFixed(2)} TND</span>
                </div>
                <div className="flex justify-between font-dm text-sm text-gray-500">
                  <span>Livraison</span>
                  <span className={shipping === 0 ? 'text-green-600' : ''}>{shipping === 0 ? 'Gratuite' : `${shipping.toFixed(2)} TND`}</span>
                </div>
                <div className="flex justify-between font-dm font-semibold text-noir pt-2 border-t border-gray-200">
                  <span>Total</span><span>{total.toFixed(2)} TND</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StepIndicator({ number, active, done, label }: { number: number; active: boolean; done: boolean; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-dm text-sm transition-all ${
        done ? 'bg-green-500 text-white' : active ? 'bg-noir text-creme' : 'bg-gray-200 text-gray-400'
      }`}>
        {done ? '✓' : number}
      </div>
      <span className={`font-dm text-xs ${active ? 'text-noir' : 'text-gray-400'}`}>{label}</span>
    </div>
  );
}
