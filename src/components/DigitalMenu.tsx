import React, { useState, useMemo } from 'react';
import { Search, Plus, Sparkles, Filter } from 'lucide-react';
import { MenuItem, MenuCategory, MENU_ITEMS, MENU_CATEGORIES } from '../data/restaurantData';
import { MenuItemModal } from './MenuItemModal';

interface DigitalMenuProps {
  onAddToCart: (item: MenuItem, portion?: 'Half' | 'Full') => void;
}

export const DigitalMenu: React.FC<DigitalMenuProps> = ({ onAddToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory | 'ALL'>('Kuch Khaas Din / Special Dishes');
  const [searchQuery, setSearchQuery] = useState('');
  const [dietFilter, setDietFilter] = useState<'ALL' | 'VEG' | 'NON_VEG'>('ALL');
  const [activeModalItem, setActiveModalItem] = useState<MenuItem | null>(null);

  // Filtered menu items
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      // Category match
      if (selectedCategory !== 'ALL' && item.category !== selectedCategory) {
        return false;
      }
      // Diet match
      if (dietFilter === 'VEG' && !item.isVegetarian) return false;
      if (dietFilter === 'NON_VEG' && item.isVegetarian) return false;
      // Search match
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(query);
        const matchesCode = item.code.includes(query);
        const matchesCat = item.category.toLowerCase().includes(query);
        if (!matchesName && !matchesCode && !matchesCat) return false;
      }
      return true;
    });
  }, [selectedCategory, dietFilter, searchQuery]);

  return (
    <section id="menu" className="py-16 sm:py-24 bg-[#FAF8F5] dark:bg-[#0E1310] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-10">
          <p className="text-xs uppercase tracking-[0.25em] font-semibold text-[#C59B27]">
            Transcribed from Official Menu Pages
          </p>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0D3824] dark:text-[#F3F7F5]">
            The Digital Dastarkhwan
          </h2>
          <div className="w-16 h-0.5 bg-[#C59B27] mx-auto mt-4" />
          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 pt-2">
            Explore authentic Awadhi dishes, charcoal tandoor specials, gravies, and traditional breads. All prices transcribed directly from the restaurant’s printed menu cards.
          </p>
        </div>

        {/* Search & Dietary Controls */}
        <div className="max-w-4xl mx-auto mb-8 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
            
            {/* Search Input */}
            <div className="relative w-full sm:flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dish (e.g. Galawati, Nahari, Biryani, 182)..."
                className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800/80 text-stone-900 dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-[#C59B27] transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-400 hover:text-stone-600 dark:hover:text-stone-200"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Dietary Segmented Control */}
            <div className="flex items-center gap-1 p-1 bg-stone-100 dark:bg-stone-800/70 rounded-xl border border-stone-200/80 dark:border-stone-700 w-full sm:w-auto shrink-0 justify-center">
              <button
                type="button"
                onClick={() => setDietFilter('ALL')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  dietFilter === 'ALL'
                    ? 'bg-white dark:bg-stone-900 text-stone-900 dark:text-white shadow-sm'
                    : 'text-stone-600 dark:text-stone-400 hover:text-stone-900'
                }`}
              >
                All Dishes
              </button>
              <button
                type="button"
                onClick={() => setDietFilter('NON_VEG')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                  dietFilter === 'NON_VEG'
                    ? 'bg-white dark:bg-stone-900 text-red-600 dark:text-red-400 shadow-sm'
                    : 'text-stone-600 dark:text-stone-400 hover:text-stone-900'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-red-600" />
                <span>Non-Veg</span>
              </button>
              <button
                type="button"
                onClick={() => setDietFilter('VEG')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                  dietFilter === 'VEG'
                    ? 'bg-white dark:bg-stone-900 text-emerald-600 dark:text-emerald-400 shadow-sm'
                    : 'text-stone-600 dark:text-stone-400 hover:text-stone-900'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-emerald-600" />
                <span>Veg Only</span>
              </button>
            </div>

          </div>

          {/* Category Filter Navigation Bar */}
          <div className="overflow-x-auto pb-2 scrollbar-none flex items-center gap-2 border-b border-stone-200 dark:border-stone-800">
            <button
              onClick={() => setSelectedCategory('ALL')}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === 'ALL'
                  ? 'bg-[#0D3824] text-white dark:bg-[#C59B27] dark:text-[#0E1310] shadow-sm'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white hover:bg-stone-100 dark:hover:bg-stone-800'
              }`}
            >
              All Categories ({MENU_ITEMS.length})
            </button>
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  selectedCategory === cat.id
                    ? 'bg-[#0D3824] text-white dark:bg-[#C59B27] dark:text-[#0E1310] shadow-sm'
                    : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white hover:bg-stone-100 dark:hover:bg-stone-800'
                }`}
              >
                {cat.label} ({cat.count})
              </button>
            ))}
          </div>
        </div>

        {/* Menu Items Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 px-4 max-w-md mx-auto space-y-3">
            <Filter className="w-8 h-8 mx-auto text-stone-400" />
            <h3 className="font-serif-luxury text-xl font-bold text-stone-800 dark:text-stone-200">
              No matching menu items
            </h3>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              Try adjusting your search terms or dietary filter.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setDietFilter('ALL');
                setSelectedCategory('ALL');
              }}
              className="text-xs font-semibold text-[#C59B27] underline"
            >
              Reset all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => setActiveModalItem(item)}
                className="group relative flex flex-col justify-between rounded-2xl bg-white dark:bg-[#141A16] border border-stone-200/80 dark:border-stone-800/80 hover:border-[#C59B27]/60 dark:hover:border-[#C59B27]/60 transition-all duration-300 shadow-xs hover:shadow-lg cursor-pointer overflow-hidden"
              >
                {/* Photo Header on Every Item */}
                <div className="relative h-44 w-full bg-stone-100 dark:bg-stone-900 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent pointer-events-none" />

                  {/* Top Bar Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-md text-white font-mono text-[11px] font-semibold">
                      #{item.code}
                    </span>
                    {item.isSpecialty && (
                      <span className="flex items-center gap-1 text-[11px] bg-[#C59B27] text-[#0E1310] font-bold px-2 py-0.5 rounded-md shadow-sm">
                        <Sparkles className="w-3 h-3" />
                        <span>Specialty</span>
                      </span>
                    )}
                  </div>

                  {/* Bottom Bar on Photo: Veg Indicator & Category */}
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white text-xs">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`w-3.5 h-3.5 rounded-xs border flex items-center justify-center shrink-0 bg-white ${
                          item.isVegetarian ? 'border-emerald-600' : 'border-red-600'
                        }`}
                        title={item.isVegetarian ? 'Vegetarian' : 'Non-Vegetarian'}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            item.isVegetarian ? 'bg-emerald-600' : 'bg-red-600'
                          }`}
                        />
                      </span>
                      <span className="text-[11px] font-medium text-stone-200">
                        {item.isVegetarian ? 'Vegetarian' : 'Non-Veg'}
                      </span>
                    </div>
                    <span className="text-[11px] text-stone-300 truncate max-w-[150px]">
                      {item.category}
                    </span>
                  </div>
                </div>

                {/* Card Text Content */}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1.5">
                    <h3 className="font-serif-luxury text-lg font-bold text-stone-900 dark:text-stone-100 group-hover:text-[#0D3824] dark:group-hover:text-[#E8D092] transition-colors leading-snug">
                      {item.name}
                    </h3>

                    {item.description && (
                      <p className="text-xs text-stone-500 dark:text-stone-400 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    )}
                    {item.pieces && (
                      <span className="inline-block text-[11px] text-stone-400 font-medium">
                        Serving: {item.pieces}
                      </span>
                    )}
                  </div>

                  {/* Price & Add to Cart Controls */}
                  <div className="pt-3 border-t border-stone-100 dark:border-stone-800/80 flex items-center justify-between gap-2">
                    <div>
                      {item.hasPortions ? (
                        <div className="text-xs text-stone-600 dark:text-stone-300 space-x-1.5">
                          <span>Half: <strong className="tabular-nums text-stone-900 dark:text-white">₹{item.halfPrice}</strong></span>
                          <span className="text-stone-300 dark:text-stone-700">·</span>
                          <span>Full: <strong className="tabular-nums text-stone-900 dark:text-white">₹{item.fullPrice}</strong></span>
                        </div>
                      ) : (
                        <span className="font-serif-luxury text-xl font-bold text-[#0D3824] dark:text-[#E8D092] tabular-nums">
                          {item.priceDisplay ? item.priceDisplay : `₹${item.price}`}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (item.hasPortions) {
                          setActiveModalItem(item);
                        } else {
                          onAddToCart(item);
                        }
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider text-stone-700 dark:text-stone-200 bg-stone-100 dark:bg-stone-800 hover:bg-[#0D3824] hover:text-white dark:hover:bg-[#C59B27] dark:hover:text-[#0E1310] transition-colors shrink-0 shadow-2xs"
                      title={item.hasPortions ? "Select Half/Full portion" : "Add item to demo cart"}
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{item.hasPortions ? 'Portions' : 'Add'}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modal for item detail */}
        <MenuItemModal
          item={activeModalItem}
          onClose={() => setActiveModalItem(null)}
          onAddToCart={onAddToCart}
        />

      </div>
    </section>
  );
};
