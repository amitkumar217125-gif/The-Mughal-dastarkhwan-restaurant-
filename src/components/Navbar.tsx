import React, { useState } from 'react';
import { ShoppingBag, Sun, Moon, MoreVertical, X, Phone, Crown, Sparkles, Calendar } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface NavbarProps {
  cartItemCount: number;
  onOpenCart: () => void;
  onOpenReservation: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartItemCount,
  onOpenCart,
  onOpenReservation,
  darkMode,
  onToggleDarkMode,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '#' },
    { label: 'Popular Dishes', href: '#popular' },
    { label: 'Full Menu', href: '#full-menu' },
    { label: 'About', href: '#about' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact', href: '#location' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#FAF6EE]/95 dark:bg-[#1A050B]/95 border-b border-[#580F1E]/20 dark:border-[#D4AF37]/30 transition-colors duration-200">
      <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-2 sm:gap-4 lg:gap-8">
          
          {/* Zone 1: Royal Logo Emblem & Brand Wordmark */}
          <a
            href="#"
            className="flex items-center gap-2 sm:gap-3 group min-w-0 shrink"
            title="The Mughal's Dastarkhwan - Home"
          >
            {/* Royal Mughlai Crest Logo */}
            <div className="relative w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-gradient-to-br from-[#580F1E] to-[#380712] border-2 border-[#C59B27] flex items-center justify-center shadow-md group-hover:border-[#DFBE65] transition-colors shrink-0">
              <Crown className="w-5 h-5 sm:w-6 sm:h-6 text-[#DFBE65]" />
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#C59B27] border border-[#FAF6EE] flex items-center justify-center">
                <Sparkles className="w-2 h-2 text-[#580F1E]" />
              </div>
            </div>

            {/* Brand Text & Tagline */}
            <div className="flex flex-col min-w-0">
              <span className="font-serif-luxury text-base sm:text-xl lg:text-2xl font-bold tracking-tight text-[#580F1E] dark:text-[#FAF4E6] group-hover:text-[#C59B27] transition-colors leading-tight truncate">
                The Mughal's Dastarkhwan
              </span>
              <span className="text-[9px] sm:text-[11px] tracking-[0.12em] sm:tracking-[0.2em] uppercase font-semibold text-[#C59B27] dark:text-[#DFBE65] leading-none truncate">
                Experience the Royal Feast
              </span>
            </div>
          </a>

          {/* Zone 2: Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-7 text-sm font-semibold text-stone-700 dark:text-stone-300">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-[#580F1E] dark:hover:text-[#C59B27] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#C59B27]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Header Controls (Theme Toggle, Cart, Reservation, 3-Dot Menu) */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 lg:gap-3 shrink-0">
            {/* Direct Telephone Link on larger screens */}
            <a
              href={RESTAURANT_INFO.phoneTel}
              className="hidden md:inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 dark:text-stone-300 hover:text-[#580F1E] dark:hover:text-[#C59B27] px-2.5 py-1.5 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors whitespace-nowrap"
              title="Call The Mughal's Dastarkhwan directly"
            >
              <Phone className="w-3.5 h-3.5 text-[#C59B27]" />
              <span className="font-mono">0522 4044777</span>
            </a>

            {/* Dark / Light Toggle */}
            <button
              onClick={onToggleDarkMode}
              className="p-2 sm:px-2.5 sm:py-1.5 rounded-xl bg-stone-100/90 dark:bg-stone-800/90 border border-stone-200 dark:border-stone-700 hover:border-[#C59B27] dark:hover:border-[#C59B27] transition-all cursor-pointer shadow-2xs flex items-center gap-1.5"
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {darkMode ? (
                <>
                  <Moon className="w-4 h-4 text-[#DFBE65] fill-[#DFBE65]" />
                  <span className="text-[11px] font-semibold text-stone-200 hidden xl:inline">Dark</span>
                </>
              ) : (
                <>
                  <Sun className="w-4 h-4 text-amber-500 fill-amber-500" />
                  <span className="text-[11px] font-semibold text-stone-700 hidden xl:inline">Light</span>
                </>
              )}
            </button>

            {/* Call Now direct icon */}
            <a
              href={RESTAURANT_INFO.phoneTel}
              className="p-2 rounded-xl text-stone-700 dark:text-stone-200 hover:text-emerald-700 dark:hover:text-emerald-400 hover:bg-stone-100 dark:hover:bg-stone-800/80 border border-stone-200/80 dark:border-stone-700/80 transition-colors flex items-center justify-center cursor-pointer shadow-2xs"
              aria-label={`Call Now: ${RESTAURANT_INFO.listedPhone}`}
              title={`Call Now (${RESTAURANT_INFO.listedPhone})`}
            >
              <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-700 dark:text-emerald-400" />
            </a>

            {/* Menu Selection Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2 rounded-xl text-stone-700 dark:text-stone-200 hover:text-[#580F1E] dark:hover:text-[#C59B27] hover:bg-stone-100 dark:hover:bg-stone-800/80 border border-transparent hover:border-[#C59B27]/40 transition-colors"
              aria-label={`Open menu selection cart with ${cartItemCount} items`}
              title="Cart"
            >
              <ShoppingBag className="w-5 h-5 text-[#580F1E] dark:text-[#E8D092]" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#C59B27] text-white text-[10px] font-bold rounded-full w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center tabular-nums shadow-sm">
                  {cartItemCount}
                </span>
              )}
            </button>

            {/* Primary Action Button (sm screens and above) */}
            <button
              onClick={onOpenReservation}
              className="hidden sm:inline-flex items-center justify-center px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-[#580F1E] hover:bg-[#78162B] dark:bg-[#C59B27] dark:hover:bg-[#DFBE65] dark:text-[#1A050B] rounded-xl transition-all shadow-sm hover:shadow-md whitespace-nowrap cursor-pointer"
            >
              Book Table
            </button>

            {/* Top-Right 3-Dot Menu / Hamburger Trigger (Cleanly aligned, never off-screen) */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-stone-700 dark:text-stone-200 hover:text-[#580F1E] dark:hover:text-[#C59B27] hover:bg-stone-100 dark:hover:bg-stone-800/80 border border-stone-200/80 dark:border-stone-700/80 transition-colors cursor-pointer"
              aria-label="Toggle navigation options menu"
              aria-expanded={mobileMenuOpen}
              title="More options & menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-[#580F1E] dark:text-[#E8D092]" />
              ) : (
                <div className="flex items-center justify-center">
                  <MoreVertical className="w-5 h-5 text-[#580F1E] dark:text-[#E8D092]" />
                </div>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu (Smooth & Perfectly Contained) */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF6EE] dark:bg-[#1A050B] border-b border-[#580F1E]/20 dark:border-[#D4AF37]/30 px-4 pt-3 pb-6 space-y-4 shadow-xl animate-in slide-in-from-top duration-200">
          
          {/* Quick Header in Mobile Menu */}
          <div className="flex items-center justify-between pb-2 border-b border-stone-200/60 dark:border-stone-800">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-[#580F1E] border border-[#C59B27] flex items-center justify-center">
                <Crown className="w-4 h-4 text-[#DFBE65]" />
              </div>
              <span className="font-serif-luxury font-bold text-sm text-[#580F1E] dark:text-[#FAF4E6]">
                Restaurant Directory
              </span>
            </div>
            <span className="text-[10px] uppercase font-bold tracking-wider text-[#C59B27]">Kaiserbagh</span>
          </div>

          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-3.5 py-2.5 text-sm font-semibold text-stone-800 dark:text-stone-200 hover:text-[#580F1E] dark:hover:text-[#C59B27] rounded-xl hover:bg-stone-100 dark:hover:bg-stone-900/60 transition-colors"
              >
                <span>{link.label}</span>
                {link.label === 'Popular Dishes' && (
                  <span className="px-2 py-0.5 rounded-full bg-[#580F1E] text-white text-[10px] font-bold">
                    7 Dishes
                  </span>
                )}
                {link.label === 'Full Menu' && (
                  <span className="px-2 py-0.5 rounded-full bg-[#C59B27] text-black text-[10px] font-bold">
                    3 Cards
                  </span>
                )}
              </a>
            ))}
          </nav>
          
          {/* Mobile Theme Toggle Row */}
          <div className="flex items-center justify-between px-3.5 py-2.5 bg-stone-100/80 dark:bg-stone-900/80 rounded-xl border border-stone-200/60 dark:border-stone-800">
            <span className="text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-300">
              Color Theme
            </span>
            <button
              onClick={onToggleDarkMode}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs font-semibold shadow-2xs"
            >
              {darkMode ? (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#DFBE65] fill-[#DFBE65]" />
                  <span className="text-stone-200">Dark Mode</span>
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  <span className="text-stone-700">Light Mode</span>
                </>
              )}
            </button>
          </div>

          {/* Action CTAs in Mobile Menu */}
          <div className="pt-2 flex flex-col gap-2">
            <a
              href={RESTAURANT_INFO.phoneTel}
              className="flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-stone-800 dark:text-stone-100 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl shadow-xs"
            >
              <Phone className="w-4 h-4 text-[#C59B27]" />
              <span>Call: 0522 4044777</span>
            </a>
            
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenReservation();
              }}
              className="w-full py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#580F1E] hover:bg-[#78162B] dark:bg-[#C59B27] dark:hover:bg-[#DFBE65] dark:text-[#1A050B] rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Table</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
