import React from 'react';
import { Phone, MapPin, Clock } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#091D13] text-stone-300 border-t border-[#0D3824] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Brand & Identity */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-serif-luxury text-2xl font-bold text-[#FAF8F5]">
              {RESTAURANT_INFO.name}
            </h3>
            <p className="font-serif-luxury text-sm italic text-[#C59B27]">
              {RESTAURANT_INFO.brandLine}
            </p>
            <p className="text-xs text-stone-400 leading-relaxed max-w-sm">
              Dining destination for Mughlai, Lucknowi, North Indian and Chinese culinary specialties. Serving guests at the Novelty Cinema Building in Kaiserbagh, Lalbagh, Lucknow.
            </p>
          </div>

          {/* Directory Contact Information */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C59B27]">
              Directory Details
            </h4>
            <div className="space-y-2.5 text-xs text-stone-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C59B27] shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  {RESTAURANT_INFO.address}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C59B27] shrink-0" />
                <a
                  href={RESTAURANT_INFO.phoneTel}
                  className="font-mono hover:text-[#C59B27] transition-colors"
                >
                  {RESTAURANT_INFO.listedPhone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#C59B27] shrink-0" />
                <span>{RESTAURANT_INFO.openingHours}</span>
              </div>
            </div>
          </div>

          {/* Quick Internal Navigation */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C59B27]">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#about" className="hover:text-[#C59B27] transition-colors">
                  About Restaurant
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#C59B27] transition-colors">
                  Digital Dastarkhwan Menu
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#C59B27] transition-colors">
                  Ratings & Reviews (4.2★)
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#C59B27] transition-colors">
                  Dining & Food Gallery
                </a>
              </li>
              <li>
                <a href="#location" className="hover:text-[#C59B27] transition-colors">
                  Location & Map Directions
                </a>
              </li>
              <li>
                <a href="#booking" className="hover:text-[#C59B27] transition-colors">
                  Table Booking Request
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Clean Copyright & Factual Boundary */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>
            © {new Date().getFullYear()} {RESTAURANT_INFO.name}. All rights reserved.
          </p>
          <p className="text-[11px] text-stone-500">
            Interactive Website Demonstration · Transcribed from official menu cards · No online payments processed
          </p>
        </div>
      </div>
    </footer>
  );
};
