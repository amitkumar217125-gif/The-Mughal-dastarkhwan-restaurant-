import React from 'react';
import { Sparkles, Plus, Check, Flame } from 'lucide-react';
import { POPULAR_DISHES, PopularDish } from '../data/popularDishes';
import { MenuItem } from '../data/restaurantData';

interface PopularDishesSectionProps {
  onAddToCart?: (item: MenuItem, portion?: 'Half' | 'Full') => void;
}

export const PopularDishesSection: React.FC<PopularDishesSectionProps> = ({ onAddToCart }) => {
  return (
    <section id="popular" className="py-16 sm:py-24 bg-[#FBF7F0] dark:bg-[#1A050B] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Royal Crimson & Gold Theme */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#580F1E]/10 dark:bg-[#D4AF37]/15 border border-[#580F1E]/20 dark:border-[#D4AF37]/30 text-xs font-semibold uppercase tracking-[0.2em] text-[#580F1E] dark:text-[#E8D092]">
            <Flame className="w-3.5 h-3.5 text-[#C59B27]" />
            <span>Signature Awadhi Highlights</span>
          </div>

          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#4A0A17] dark:text-[#FAF4E6]">
            Popular Highlights
          </h2>
          
          <div className="flex items-center justify-center gap-3 pt-1">
            <div className="w-12 h-0.5 bg-[#C59B27]/40" />
            <Sparkles className="w-4 h-4 text-[#C59B27]" />
            <div className="w-12 h-0.5 bg-[#C59B27]/40" />
          </div>

          <p className="text-sm sm:text-base text-stone-700 dark:text-stone-300 max-w-2xl mx-auto leading-relaxed pt-2">
            The most celebrated Mughlai specialties at The Mughal’s Dastarkhwan, crafted with generations-old Awadhi spice secrets, slow-simmered gravies, and melt-in-mouth textures.
          </p>
        </div>

        {/* 7 Popular Dishes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-7">
          {POPULAR_DISHES.map((dish, index) => {
            // Convert to MenuItem shape for cart interaction
            const menuItem: MenuItem = {
              id: dish.id,
              code: `POP-${index + 1}`,
              name: dish.name,
              category: 'Kuch Khaas Din / Special Dishes',
              price: dish.price,
              isVegetarian: dish.isVegetarian,
              description: dish.description,
              image: dish.image,
              isSpecialty: true,
            };

            return (
              <div
                key={dish.id}
                className="group relative flex flex-col justify-between rounded-2xl bg-white dark:bg-[#250810] border border-[#580F1E]/15 dark:border-[#D4AF37]/25 shadow-md hover:shadow-xl hover:border-[#C59B27] dark:hover:border-[#C59B27] transition-all duration-300 overflow-hidden"
              >
                {/* Dish Photo Container */}
                <div className="relative h-52 sm:h-56 w-full bg-stone-100 dark:bg-stone-900 overflow-hidden">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (!target.dataset.tried) {
                        target.dataset.tried = '1';
                        const filename = dish.image.split('/').pop();
                        target.src = `/images/${filename}`;
                      } else if (target.dataset.tried === '1') {
                        target.dataset.tried = '2';
                        const filename = dish.image.split('/').pop();
                        target.src = `/src/assets/images/${filename}`;
                      }
                    }}
                  />
                  {/* Subtle Royal Crimson Gradient Scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    {/* "Popular" Badge in Royal Crimson & Gold */}
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#580F1E] dark:bg-[#78162B] text-white border border-[#C59B27]/50 text-xs font-bold uppercase tracking-wider shadow-md">
                      <Sparkles className="w-3 h-3 text-[#E8D092]" />
                      <span>{dish.badge}</span>
                    </span>

                    {/* Category Tag */}
                    <span className="px-2.5 py-0.5 rounded-md bg-black/60 backdrop-blur-md text-[#E8D092] text-[11px] font-medium border border-white/10">
                      {dish.category}
                    </span>
                  </div>

                  {/* Non-Veg Tag on bottom-left */}
                  <div className="absolute bottom-2.5 left-3 flex items-center gap-1.5 text-xs text-white">
                    <span className="w-3.5 h-3.5 rounded-xs border border-red-500 flex items-center justify-center bg-white shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
                    </span>
                    <span className="text-[11px] font-semibold text-stone-200">Non-Veg Signature</span>
                  </div>
                </div>

                {/* Dish Content Body */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-serif-luxury text-xl sm:text-2xl font-bold text-[#4A0A17] dark:text-[#FAF4E6] group-hover:text-[#78162B] dark:group-hover:text-[#E8D092] transition-colors leading-tight">
                      {dish.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 line-clamp-2 leading-relaxed">
                      {dish.description}
                    </p>
                    {dish.dinerHighlight && (
                      <p className="text-[11px] italic text-[#78162B] dark:text-[#DFBE65] font-medium">
                        "{dish.dinerHighlight}"
                      </p>
                    )}
                  </div>

                  {/* Pricing & Add Action Strip */}
                  <div className="pt-3 border-t border-[#580F1E]/10 dark:border-white/10 flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-stone-400 dark:text-stone-400 font-semibold block">
                        Menu Price
                      </span>
                      <span className="font-serif-luxury text-2xl font-bold text-[#580F1E] dark:text-[#E8D092] tabular-nums">
                        {dish.priceDisplay}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onAddToCart && onAddToCart(menuItem)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider text-white bg-[#580F1E] hover:bg-[#78162B] dark:bg-[#C59B27] dark:hover:bg-[#DFBE65] dark:text-[#1A050B] transition-all shadow-sm hover:shadow-md cursor-pointer shrink-0"
                      title={`Add ${dish.name} to your selection`}
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Order</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
