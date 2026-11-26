'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import StoreContextProvider from '../context/StoreContext';
import { Toaster } from 'react-hot-toast';
import Navbar from '../components/Navbar/Navbars';
import Footer from '../components/Footer/Footer';
import '../index.css';

export const dynamic = 'force-dynamic';

export default function RootLayout({ children }) {
  const pathname = usePathname();
  const isAuthPage = pathname?.startsWith('/login');
  const isDashboardPage = pathname?.startsWith('/student') || pathname?.startsWith('/alumni');

  const showNavbar = !isAuthPage;
  const showFooter = !isAuthPage && !isDashboardPage;

  return (
    <html lang="en">
      <head>
        <title>ConnectAlum — Connect Students & Alumni</title>
        <meta name="description" content="Enterprise-grade full-stack platform bridging the gap between Students and Alumni" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        <StoreContextProvider>
          <Toaster position="top-right" />
          <div className="app flex flex-col min-h-screen">
            {showNavbar && <Navbar />}
            <div className="flex-1">
              {children}
            </div>
            {showFooter && <Footer />}
          </div>
        </StoreContextProvider>
      </body>
    </html>
  );
}
