import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { ReviewsSection } from './components/ReviewsSection';
import { Gallery } from './components/Gallery';
import { RestaurantInfo } from './components/RestaurantInfo';
import { TableBookingSection } from './components/TableBookingSection';
import { Footer } from './components/Footer';
import { DemoCartDrawer } from './components/DemoCartDrawer';
import { DastarkhwanAI } from './components/DastarkhwanAI';
import { LoadingScreen } from './components/LoadingScreen';
import { PopularDishesSection } from './components/PopularDishesSection';
import { FullMenuCardSection } from './components/FullMenuCardSection';
import { MenuItem, RESTAURANT_INFO } from './data/restaurantData';
import { CartItem } from './types/cart';
import { Bot, ShoppingBag, Check, Phone } from 'lucide-react';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('dastarkhwan_theme');
      if (saved) return saved === 'dark';
    }
    return false;
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [lastAddedAlert, setLastAddedAlert] = useState<string | null>(null);

  // Sync dark mode class with root HTML element & localStorage
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      try {
        localStorage.setItem('dastarkhwan_theme', 'dark');
      } catch {
        // Safe localStorage fallback
      }
    } else {
      document.documentElement.classList.remove('dark');
      try {
        localStorage.setItem('dastarkhwan_theme', 'light');
      } catch {
        // Safe localStorage fallback
      }
    }
  }, [darkMode]);

  // Cart operations
  const handleAddToCart = (item: MenuItem, portion?: 'Half' | 'Full') => {
    const unitPrice =
      portion === 'Half' && item.halfPrice
        ? item.halfPrice
        : portion === 'Full' && item.fullPrice
        ? item.fullPrice
        : item.price;

    const cartItemId = `${item.id}-${portion || 'standard'}`;

    setCartItems((prev) => {
      const existing = prev.find((ci) => ci.cartItemId === cartItemId);
      if (existing) {
        return prev.map((ci) =>
          ci.cartItemId === cartItemId
            ? { ...ci, quantity: ci.quantity + 1 }
            : ci
        );
      }
      return [
        ...prev,
        {
          cartItemId,
          item,
          portion,
          unitPrice,
          quantity: 1,
        },
      ];
    });

    // Brief feedback alert
    setLastAddedAlert(`${item.name}${portion ? ` (${portion})` : ''} added`);
    setTimeout(() => {
      setLastAddedAlert(null);
    }, 2800);
  };

  const handleUpdateQuantity = (cartItemId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((ci) => {
          if (ci.cartItemId === cartItemId) {
            const newQty = ci.quantity + delta;
            return newQty > 0 ? { ...ci, quantity: newQty } : null;
          }
          return ci;
        })
        .filter((ci): ci is CartItem => ci !== null)
    );
  };

  const handleRemoveItem = (cartItemId: string) => {
    setCartItems((prev) => prev.filter((ci) => ci.cartItemId !== cartItemId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce((acc, ci) => acc + ci.quantity, 0);

  const scrollToBooking = () => {
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden flex flex-col bg-[#FAF8F5] dark:bg-[#0E1310] text-[#1A1E1B] dark:text-[#E8F1EC] transition-colors duration-200">
      
      {/* 1. Loading Screen */}
      {isLoading && (
        <LoadingScreen onComplete={() => setIsLoading(false)} />
      )}

      {/* 2. Top Navigation Bar */}
      <Navbar
        cartItemCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenReservation={scrollToBooking}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
      />

      {/* 3. Main Page Flow */}
      <main className="flex-1 w-full max-w-full overflow-x-hidden">
        <Hero />
        {/* Top Section: 'Popular Highlights' featuring 7 signature dishes with details */}
        <PopularDishesSection onAddToCart={handleAddToCart} />
        {/* Bottom Section: 'Complete Menu Card' slider featuring 3 original menu card photos */}
        <FullMenuCardSection />
        <About />
        <ReviewsSection />
        <Gallery />
        <RestaurantInfo />
        <TableBookingSection />
      </main>

      {/* 4. Footer */}
      <Footer />

      {/* 5. Drawers and Modals */}
      <DemoCartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <DastarkhwanAI
        isOpen={isAIOpen}
        onClose={() => setIsAIOpen(false)}
      />

      {/* Floating Action Controls (Dastarkhwan AI) */}
      <div className="fixed bottom-4 right-3 sm:bottom-6 sm:right-6 z-30 flex flex-col items-end gap-2.5 sm:gap-3 pointer-events-none max-w-[calc(100vw-1.5rem)]">
        
        {/* Toast alert when item is added */}
        {lastAddedAlert && (
          <div
            onClick={() => setIsCartOpen(true)}
            className="pointer-events-auto flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0D3824] text-white text-xs font-semibold shadow-xl border border-[#C59B27]/40 cursor-pointer animate-in fade-in slide-in-from-bottom-2 duration-200"
          >
            <Check className="w-3.5 h-3.5 text-[#C59B27]" />
            <span>{lastAddedAlert}</span>
            <span className="text-[10px] text-[#DFBE65] underline ml-1">View Cart</span>
          </div>
        )}

        <div className="flex items-center gap-2.5 pointer-events-auto">
          {/* Direct Call Now Icon Button */}
          <a
            href={RESTAURANT_INFO.phoneTel}
            className="flex items-center justify-center w-12 h-12 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white border border-emerald-400/40 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all cursor-pointer"
            aria-label={`Call Now: ${RESTAURANT_INFO.listedPhone}`}
            title={`Call Now (${RESTAURANT_INFO.listedPhone})`}
          >
            <Phone className="w-5 h-5 text-white" />
          </a>

          {/* Dastarkhwan AI Guide Button */}
          <button
            onClick={() => setIsAIOpen(true)}
            className="group relative flex items-center gap-2 px-4 h-12 rounded-full bg-[#0D3824] text-white border border-[#C59B27] shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all cursor-pointer"
            aria-label="Open Dastarkhwan AI Guide"
          >
            <Bot className="w-5 h-5 text-[#C59B27]" />
            <span className="text-xs font-semibold hidden sm:inline text-[#FAF8F5]">
              Dastarkhwan AI Guide
            </span>
          </button>
        </div>
      </div>

    </div>
  );
}
