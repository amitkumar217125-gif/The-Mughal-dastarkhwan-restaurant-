import React from 'react';
import { MapPin, Clock, Phone, Navigation, ExternalLink, ShieldCheck } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

export const RestaurantInfo: React.FC = () => {
  return (
    <section id="location" className="py-16 sm:py-24 bg-[#FAF8F5] dark:bg-[#0E1310] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-14">
          <p className="text-xs uppercase tracking-[0.25em] font-semibold text-[#C59B27]">
            Find Us in Kaiserbagh
          </p>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0D3824] dark:text-[#F3F7F5]">
            Location & Hours
          </h2>
          <div className="w-16 h-0.5 bg-[#C59B27] mx-auto mt-4" />
          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 pt-2">
            Visit us on the first floor above the Novelty Cinema landmark in Lalbagh, Lucknow.
          </p>
        </div>

        {/* 2-Column Grid: Contact/Details Cards + Map Frame */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Details Card */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              
              {/* Address Card */}
              <div className="p-6 rounded-2xl bg-white dark:bg-[#141A16] border border-stone-200/80 dark:border-stone-800 shadow-sm flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#0D3824]/10 dark:bg-[#C59B27]/10 flex items-center justify-center text-[#0D3824] dark:text-[#C59B27] shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-xs uppercase tracking-wider font-semibold text-stone-400">
                    Restaurant Address
                  </h3>
                  <p className="text-base font-semibold text-stone-900 dark:text-stone-100">
                    The Mughal’s Dastarkhwan
                  </p>
                  <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                    {RESTAURANT_INFO.address}
                  </p>
                  <div className="pt-2">
                    <a
                      href={RESTAURANT_INFO.mapDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D3824] dark:text-[#C59B27] hover:underline"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      <span>Open in Google Maps</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Hours Card */}
              <div className="p-6 rounded-2xl bg-white dark:bg-[#141A16] border border-stone-200/80 dark:border-stone-800 shadow-sm flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#0D3824]/10 dark:bg-[#C59B27]/10 flex items-center justify-center text-[#0D3824] dark:text-[#C59B27] shrink-0 mt-0.5">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-xs uppercase tracking-wider font-semibold text-stone-400">
                    Listed Opening Hours
                  </h3>
                  <p className="text-base font-semibold text-stone-900 dark:text-stone-100">
                    {RESTAURANT_INFO.openingHours}
                  </p>
                  <p className="text-xs text-stone-500 dark:text-stone-400">
                    Lunch service begins at 12:30 PM · Dinner service closes at 10:30 PM.
                  </p>
                </div>
              </div>

              {/* Telephone Card */}
              <div className="p-6 rounded-2xl bg-white dark:bg-[#141A16] border border-stone-200/80 dark:border-stone-800 shadow-sm flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#0D3824]/10 dark:bg-[#C59B27]/10 flex items-center justify-center text-[#0D3824] dark:text-[#C59B27] shrink-0 mt-0.5">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-xs uppercase tracking-wider font-semibold text-stone-400">
                    Listed Telephone
                  </h3>
                  <a
                    href={RESTAURANT_INFO.phoneTel}
                    className="text-lg font-bold font-mono text-[#0D3824] dark:text-[#E8D092] hover:underline block"
                  >
                    {RESTAURANT_INFO.listedPhone}
                  </a>
                  <p className="text-xs text-stone-500 dark:text-stone-400">
                    Direct line for dining inquiries and table reservation confirmations.
                  </p>
                </div>
              </div>

            </div>

            {/* Informational Transparency Disclaimer */}
            <div className="p-4 rounded-xl bg-stone-100 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 text-xs text-stone-500 dark:text-stone-400 flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#C59B27] shrink-0 mt-0.5" />
              <span>
                <strong>Listing Disclaimer:</strong> Phone number and opening hours reflect public local directory records. Guests are advised to call directly for festival timings and special event reservations.
              </span>
            </div>
          </div>

          {/* Interactive Map Visual Frame */}
          <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-stone-200/80 dark:border-stone-800 bg-white dark:bg-[#141A16] shadow-sm flex flex-col">
            <div className="p-4 bg-stone-100 dark:bg-stone-800/80 border-b border-stone-200 dark:border-stone-700/80 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 text-stone-700 dark:text-stone-200 font-medium">
                <Navigation className="w-4 h-4 text-[#C59B27]" />
                <span>Kaiserbagh Officer's Colony · Lalbagh, Lucknow</span>
              </div>
              <a
                href={RESTAURANT_INFO.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0D3824] dark:text-[#C59B27] font-semibold hover:underline flex items-center gap-1"
              >
                <span>Full Screen</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Embedded Interactive OpenStreetMap / Google Map Directions Presentation */}
            <div className="relative flex-1 min-h-[380px] bg-stone-200 dark:bg-stone-900 overflow-hidden">
              <iframe
                title="Location of The Mughal's Dastarkhwan Kaiserbagh Lucknow"
                src="https://maps.google.com/maps?q=Novelty+Cinema+Building+Kaiserbagh+Lucknow&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full min-h-[380px] border-0 filter saturate-90 contrast-105"
                loading="lazy"
                allowFullScreen
              />

              {/* Landmark Floating Tag */}
              <div className="absolute bottom-4 left-4 p-3 rounded-lg bg-white/95 dark:bg-[#0E1310]/95 backdrop-blur-md shadow-md border border-stone-200 dark:border-stone-700 max-w-xs">
                <p className="font-serif-luxury text-sm font-bold text-stone-900 dark:text-stone-100">
                  Novelty Cinema Building
                </p>
                <p className="text-[11px] text-stone-500 dark:text-stone-400">
                  First Floor · Lalbagh Crossing, Kaiserbagh, Lucknow
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
