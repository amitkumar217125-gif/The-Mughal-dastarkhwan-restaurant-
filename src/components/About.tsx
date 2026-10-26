import React from 'react';
import { Utensils, Compass, Flame, Coffee, Star } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import ambianceDiningHall from '../assets/images/ambiance_dining_hall_1791640411802.jpg';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-16 sm:py-24 bg-stone-50 dark:bg-[#121815] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-16">
          <p className="text-xs uppercase tracking-[0.25em] font-semibold text-[#C59B27]">
            Culinary Craft & Heritage
          </p>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0D3824] dark:text-[#F3F7F5]">
            About The Mughal’s Dastarkhwan
          </h2>
          <div className="w-16 h-0.5 bg-[#C59B27] mx-auto mt-4" />
          <p className="text-base sm:text-lg text-stone-600 dark:text-stone-300 leading-relaxed pt-2">
            Located in the heart of Lalbagh at the historic Novelty Cinema Building, The Mughal’s Dastarkhwan serves authentic Mughlai, Lucknowi, North Indian, and Chinese culinary specialties to visitors and local diners alike.
          </p>
          <div className="pt-2 flex items-center justify-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-xs font-semibold text-stone-800 dark:text-stone-200">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
              <span>4.2 / 5.0 Star Rating</span>
              <span className="text-stone-400">·</span>
              <span className="text-[#0D3824] dark:text-[#DFBE65]">11,206 Diner Reviews</span>
            </span>
          </div>
        </div>

        {/* 2-Column Split: Ambiance Photography & Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Visual Showcase */}
          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden shadow-lg border border-stone-200/80 dark:border-stone-800 bg-stone-100 dark:bg-stone-900 min-h-[360px]">
            <img
              src={ambianceDiningHall}
              alt="Dining room of The Mughal's Dastarkhwan in Kaiserbagh"
              className="w-full h-full object-cover"
              loading="lazy"
              onError={(e) => {
                const target = e.currentTarget;
                if (!target.dataset.tried) {
                  target.dataset.tried = '1';
                  target.src = '/images/ambiance_dining_hall_1791640411802.jpg';
                }
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <p className="font-serif-luxury text-lg font-semibold text-[#FAF8F5]">
                Dine at Kaiserbagh Officer's Colony
              </p>
              <p className="text-xs text-stone-300">
                First Floor, Novelty Cinema Building · Spacious emerald green banquette seating
              </p>
            </div>
          </div>

          {/* Factual Narrative Points */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              <div className="p-6 rounded-xl bg-white dark:bg-stone-800/60 border border-stone-200/70 dark:border-stone-700/60 shadow-sm space-y-2">
                <div className="w-10 h-10 rounded-lg bg-[#0D3824]/10 dark:bg-[#C59B27]/10 flex items-center justify-center text-[#0D3824] dark:text-[#C59B27]">
                  <Utensils className="w-5 h-5" />
                </div>
                <h3 className="font-serif-luxury text-lg font-bold text-stone-900 dark:text-stone-100">
                  Signature Awadhi Kebabs
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                  Specializing in traditional Galawati, Shami, Boti and Kakori kebabs prepared with traditional potli spices and authentic slow cooking.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-white dark:bg-stone-800/60 border border-stone-200/70 dark:border-stone-700/60 shadow-sm space-y-2">
                <div className="w-10 h-10 rounded-lg bg-[#0D3824]/10 dark:bg-[#C59B27]/10 flex items-center justify-center text-[#0D3824] dark:text-[#C59B27]">
                  <Flame className="w-5 h-5" />
                </div>
                <h3 className="font-serif-luxury text-lg font-bold text-stone-900 dark:text-stone-100">
                  Slow-Simmered Curries
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                  Renowned preparations of Nahari Gosht, Mutton Korma, Chicken Handi, and aromatic saffron-infused Yakhni Pulao.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-white dark:bg-stone-800/60 border border-stone-200/70 dark:border-stone-700/60 shadow-sm space-y-2">
                <div className="w-10 h-10 rounded-lg bg-[#0D3824]/10 dark:bg-[#C59B27]/10 flex items-center justify-center text-[#0D3824] dark:text-[#C59B27]">
                  <Compass className="w-5 h-5" />
                </div>
                <h3 className="font-serif-luxury text-lg font-bold text-stone-900 dark:text-stone-100">
                  Diverse Flavors
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                  Alongside Mughlai classics, diners can enjoy a comprehensive selection of Indian Vegetarian curries and freshly wok-fried Chinese preparations.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-white dark:bg-stone-800/60 border border-stone-200/70 dark:border-stone-700/60 shadow-sm space-y-2">
                <div className="w-10 h-10 rounded-lg bg-[#0D3824]/10 dark:bg-[#C59B27]/10 flex items-center justify-center text-[#0D3824] dark:text-[#C59B27]">
                  <Coffee className="w-5 h-5" />
                </div>
                <h3 className="font-serif-luxury text-lg font-bold text-stone-900 dark:text-stone-100">
                  Royal Tandoor & Breads
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                  A variety of tandoori and griddle breads from saffron Sheermal and handkerchief Roomali Roti to flaky Warqi and Lachha Parathas.
                </p>
              </div>

            </div>

            {/* Factual Disclaimer Card */}
            <div className="p-4 rounded-xl bg-stone-100 dark:bg-stone-800/40 border border-stone-200 dark:border-stone-700/50 text-xs text-stone-600 dark:text-stone-400">
              <span className="font-semibold text-stone-800 dark:text-stone-200">Verification note: </span>
              All culinary items and pricing on this website are transcribed directly from the physical restaurant menu sheets at Kaiserbagh, Lucknow. No unverified historical or ownership claims are made.
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
