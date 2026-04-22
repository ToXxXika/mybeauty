import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import { ToastProvider } from '@/context/ToastContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import ToastContainer from '@/components/Toast';

export const metadata: Metadata = {
  title: 'mybeauty.tn — Cosmétiques de Luxe en Tunisie',
  description: 'Découvrez notre collection de cosmétiques de luxe : soins visage, maquillage, parfums. Livraison partout en Tunisie. Paiement à la livraison.',
  keywords: 'cosmétiques, luxe, tunisie, beauté, maquillage, soins, parfums',
  openGraph: {
    title: 'mybeauty.tn — L\'élégance à portée de main',
    description: 'Cosmétiques de luxe avec livraison partout en Tunisie',
    locale: 'fr_TN'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-creme text-noir font-dm antialiased">
        <ToastProvider>
          <CartProvider>
            <Header />
            <main className="min-h-screen">
              {children}
            </main>
            <Footer />
            <CartDrawer />
            <ToastContainer />
          </CartProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
