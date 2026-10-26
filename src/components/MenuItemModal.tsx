import React, { useState } from 'react';
import { X, Plus, Check, Info } from 'lucide-react';
import { MenuItem } from '../data/restaurantData';

interface MenuItemModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToCart: (item: MenuItem, portion?: 'Half' | 'Full') => void;
}

export const MenuItemModal: React.FC<MenuItemModalProps> = ({
  item,
  onClose,
  onAddToCart,
}) => {
  if (!item) return null;

  const [selectedPortion, setSelectedPortion] = useState<'Half' | 'Full'>('Full');
  const [addedAnimation, setAddedAnimation] = useState(false);

  const activePrice = item.hasPortions
    ? selectedPortion === 'Half'
      ? item.halfPrice!
      : item.fullPrice!
    : item.price;

  const handleAdd = () => {
    onAddToCart(item, item.hasPortions ? selectedPortion : undefined);
    setAddedAnimation(true);
    setTimeout(() => {
      setAddedAnimation(false);
      onClose();
    }, 600);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-white dark:bg-[#151C18] rounded-2xl shadow-2xl border border-stone-200 dark:border-stone-800 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/80 dark:bg-stone-900/80 text-stone-700 dark:text-stone-300 hover:text-black dark:hover:text-white backdrop-blur-md transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Item Image or Pattern Header */}
        <div className="relative h-64 bg-stone-100 dark:bg-stone-900 overflow-hidden">
          {item.image ? (
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0D3824]/20 via-stone-100 dark:via-stone-900 to-[#C59B27]/10 p-6 text-center">
              <span className="font-serif-luxury text-4xl text-[#C59B27] font-semibold opacity-60">
                #{item.code}
              </span>
              <span className="text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400 mt-1">
                {item.category}
              </span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
          
          {/* Dietary Indicator on Image */}
          <div className="absolute bottom-3 left-4 flex items-center gap-2">
            <span
              className={`w-4 h-4 rounded-sm border flex items-center justify-center bg-white ${
                item.isVegetarian ? 'border-emerald-600' : 'border-red-600'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  item.isVegetarian ? 'bg-emerald-600' : 'bg-red-600'
                }`}
              />
            </span>
            <span className="text-xs font-semibold text-white uppercase tracking-wider">
              {item.isVegetarian ? 'Vegetarian' : 'Non-Vegetarian'}
            </span>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-5">
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="font-serif-luxury text-2xl font-bold text-stone-900 dark:text-white">
                {item.name}
              </h3>
              <span className="text-xs text-stone-400 font-mono shrink-0">
                Item #{item.code}
              </span>
            </div>
            <p className="text-xs uppercase tracking-wider text-[#C59B27] font-medium mt-0.5">
              {item.category} {item.pieces && `· ${item.pieces}`}
            </p>
          </div>

          {item.description && (
            <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
              {item.description}
            </p>
          )}

          {/* Portion Selection (if half/full available) */}
          {item.hasPortions && (
            <div className="space-y-2 pt-2 border-t border-stone-100 dark:border-stone-800">
              <label className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400 block">
                Select Portion
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedPortion('Half')}
                  className={`py-2 px-3 rounded-lg border text-sm font-medium transition-colors flex items-center justify-between ${
                    selectedPortion === 'Half'
                      ? 'border-[#0D3824] bg-[#0D3824]/5 dark:border-[#C59B27] dark:bg-[#C59B27]/10 text-[#0D3824] dark:text-[#E8D092]'
                      : 'border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-300 hover:border-stone-400'
                  }`}
                >
                  <span>Half Portion</span>
                  <span className="font-semibold tabular-nums">₹{item.halfPrice}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedPortion('Full')}
                  className={`py-2 px-3 rounded-lg border text-sm font-medium transition-colors flex items-center justify-between ${
                    selectedPortion === 'Full'
                      ? 'border-[#0D3824] bg-[#0D3824]/5 dark:border-[#C59B27] dark:bg-[#C59B27]/10 text-[#0D3824] dark:text-[#E8D092]'
                      : 'border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-300 hover:border-stone-400'
                  }`}
                >
                  <span>Full Portion</span>
                  <span className="font-semibold tabular-nums">₹{item.fullPrice}</span>
                </button>
              </div>
            </div>
          )}

          {/* Price & Action */}
          <div className="pt-4 border-t border-stone-200 dark:border-stone-800 flex items-center justify-between gap-4">
            <div>
              <span className="text-[11px] uppercase tracking-wider text-stone-500 dark:text-stone-400 block">
                Menu Price
              </span>
              <div className="text-2xl font-bold font-serif-luxury text-[#0D3824] dark:text-[#E8D092] tabular-nums">
                {item.priceDisplay ? item.priceDisplay : `₹${activePrice}`}
              </div>
            </div>

            <button
              onClick={handleAdd}
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold uppercase tracking-wider transition-all shadow-sm ${
                addedAnimation
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#0D3824] hover:bg-[#072417] text-white dark:bg-[#C59B27] dark:hover:bg-[#B38A1E] dark:text-[#0E1310]'
              }`}
            >
              {addedAnimation ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Added to Demo Cart</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  <span>Add to Demo Cart</span>
                </>
              )}
            </button>
          </div>

          <div className="flex items-center gap-1.5 text-[11px] text-stone-400 dark:text-stone-500">
            <Info className="w-3.5 h-3.5 shrink-0" />
            <span>Prices are transcribed from the restaurant's printed menu sheets.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
