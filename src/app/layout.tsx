import React from 'react';
import { Inter } from '@next/font/google';
import { CartProvider } from '@/context/CartContext';
import { AuthProvider } from '@/context/AuthContext';
import '@/styles/globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'TheosKek Tools Store - Herramientas de Desarrollo',
  description: 'Tienda online de herramientas de desarrollo web y software',
  keywords: 'herramientas, desarrollo, software, react, nextjs, theoskek',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <AuthProvider>
          <CartProvider>
            {children}
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}