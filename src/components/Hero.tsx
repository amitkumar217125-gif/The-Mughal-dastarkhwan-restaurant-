import React from 'react';
import { Phone, ArrowDown, MapPin, Clock, Star, Landmark } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import heroFacade from '../assets/images/hero_facade_dastarkhwan_1791765062798.jpg';
import heroFeast from '../assets/images/hero_mughlai_feast_1791640396222.jpg';

export const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden min-h-[600px] lg:min-h-[700px] flex items-center w-full max-w-full">
      {/* Background: Restaurant Building Facade with Royal Emerald Scrim */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroFacade}
          alt="The Mughal's Dastarkhwan Novelty Cinema Building grand facade"
          className="w-full h-full object-cover object-center scale-105 transition-transform duration-1000"
          loading="eager"
          onError={(e) => {
            const target = e.currentTarget;
            if (!target.dataset.tried) {
              target.dataset.tried = '1';
              target.src = '/images/hero_facade_dastarkhwan_1791765062798.jpg';
            }
          }}
        />
        {/* Multilayered Emerald & Dark Charcoal Vignette for perfect text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#04180E]/95 via-[#062416]/85 to-[#04140D]/80 backdrop-blur-[1.5px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#04140D] via-transparent to-[#04140D]/60 pointer-events-none" />
        <div className="absolute inset-0 bg-radial-[at_top_left] from-[#C59B27]/20 via-transparent to-black/50 pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 w-full max-w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          
          {/* Left Column: Brand Typography & Direct Actions */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Customized Photo Plaque behind The Mughal's Dastarkhwan */}
            <div className="relative overflow-hidden rounded-2xl p-4 sm:p-8 border border-[#C59B27]/40 shadow-2xl backdrop-blur-md group max-w-2xl">
              {/* Photo added directly in the background of the title */}
              <div className="absolute inset-0 z-0">
                <img
                  src={heroFacade}
                  alt="The Mughal's Dastarkhwan Novelty Cinema Building Lucknow"
                  className="w-full h-full object-cover object-center scale-100 group-hover:scale-105 transition-transform duration-700 opacity-40 mix-blend-luminosity"
                  loading="eager"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (!target.dataset.tried) {
                      target.dataset.tried = '1';
                      target.src = '/images/hero_facade_dastarkhwan_1791765062798.jpg';
                    }
                  }}
                />
                {/* Deep Royal Emerald & Charcoal overlay for pristine readability */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#03150C]/95 via-[#062416]/90 to-[#03140D]/85" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020E07] via-transparent to-[#020E07]/60" />
                {/* Gold Arch Accents */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#C59B27] to-transparent opacity-90" />
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#C59B27] to-transparent opacity-90" />
              </div>

              {/* Foreground content with The Mughal's Dastarkhwan */}
              <div className="relative z-10 space-y-3">
                {/* Heritage Kicker */}
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs uppercase tracking-[0.2em] font-semibold text-[#DFBE65]">
                  <Landmark className="w-3.5 h-3.5 text-[#C59B27] shrink-0" />
                  <span>Novelty Cinema Building, Kaiserbagh</span>
                  <span aria-hidden="true" className="hidden xs:inline">·</span>
                  <span>Lucknow</span>
                </div>

                {/* Restaurant Title */}
                <h1 className="font-serif-luxury text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#FAF8F5] drop-shadow-md leading-[1.12] break-words">
                  The Mughal’s Dastarkhwan
                </h1>

                {/* Brand Line */}
                <p className="font-serif-luxury text-lg sm:text-2xl text-[#E8D092] italic font-medium drop-shadow-sm">
                  House of Mughlai Delicacies
                </p>

                {/* Public Directory Rating & Review Trust Badge */}
                <div className="pt-2">
                  <a
                    href="#reviews"
                    className="inline-flex items-center gap-2 sm:gap-2.5 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-black/40 hover:bg-black/60 border border-[#C59B27]/40 text-white backdrop-blur-md transition-colors group/badge shadow-sm max-w-full"
                  >
                    <div className="flex items-center text-amber-400 shrink-0">
                      <Star className="w-4 h-4 fill-amber-400" />
                      <span className="font-bold text-xs ml-1 tabular-nums text-white">4.2 / 5.0</span>
                    </div>
                    <span className="text-[#C59B27]" aria-hidden="true">·</span>
                    <span className="text-[11px] sm:text-xs font-semibold text-stone-200 group-hover/badge:text-[#E8D092] transition-colors truncate">
                      11,206 Verified Diner Reviews
                    </span>
                  </a>
                </div>
              </div>
            </div>

            {/* Factual Introduction */}
            <p className="text-sm sm:text-base lg:text-lg text-stone-200 leading-relaxed max-w-xl drop-shadow-xs">
              An iconic dining landmark on the First Floor of the Novelty Cinema Building in Kaiserbagh. Serving revered Awadhi signatures, melt-in-mouth Galawati kebabs, slow-simmered Nahari Gosht, fragrant biryanis, and classic North Indian and Chinese delicacies.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-2.5 sm:gap-4">
              <a
                href="#popular"
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white bg-[#580F1E] hover:bg-[#78162B] dark:bg-[#C59B27] dark:hover:bg-[#DFBE65] dark:text-[#1A050B] rounded-xl shadow-lg hover:shadow-xl transition-all cursor-pointer"
              >
                <span>Popular Dishes</span>
                <ArrowDown className="w-4 h-4" />
              </a>

              <a
                href="#full-menu"
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#E8D092] hover:text-white bg-black/40 hover:bg-black/60 border border-[#C59B27]/40 backdrop-blur-md rounded-xl transition-all shadow-sm cursor-pointer"
              >
                <span>Full Menu Card</span>
              </a>

              <a
                href={RESTAURANT_INFO.phoneTel}
                className="inline-flex items-center gap-2 px-4 sm:px-6 py-3 sm:py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-md rounded-xl transition-all shadow-sm"
              >
                <Phone className="w-4 h-4 text-[#DFBE65]" />
                <span>Call Us</span>
              </a>
            </div>

            {/* Clean Directory Strip */}
            <div className="pt-4 sm:pt-6 border-t border-white/15 text-[11px] sm:text-xs text-stone-300 space-y-1.5 sm:space-y-2">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#DFBE65] shrink-0 mt-0.5" />
                <span>First Floor, Novelty Cinema Building, Kaiserbagh Officer's Colony, Lalbagh</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#DFBE65] shrink-0" />
                <span>Daily Service: 12:30 PM–10:30 PM · Dining Inquiries & Table Bookings</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual Showcase */}
          <div className="lg:col-span-5 relative w-full">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/15 bg-black/40 backdrop-blur-sm group">
              <img
                src={heroFeast}
                alt="Imperial Mughlai dining feast at The Mughal's Dastarkhwan"
                className="w-full h-[280px] sm:h-[380px] lg:h-[440px] object-cover group-hover:scale-105 transition-transform duration-700"
                loading="eager"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (!target.dataset.tried) {
                    target.dataset.tried = '1';
                    target.src = '/images/hero_mughlai_feast_1791640396222.jpg';
                  }
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none" />
              
              {/* Bottom Visual Caption Card */}
              <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 p-3 sm:p-4 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 text-white">
                <p className="font-serif-luxury text-base sm:text-lg font-semibold tracking-wide text-[#FAF8F5] truncate">
                  Royal Awadhi Feast
                </p>
                <p className="text-[11px] sm:text-xs text-stone-300 truncate">
                  Galawati Kababs · Nahari Gosht · Warqi Paratha
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
