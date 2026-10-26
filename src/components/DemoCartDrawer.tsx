import React from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, Phone } from 'lucide-react';
import { CartItem } from '../types/cart';
import { RESTAURANT_INFO, resolveDishImage } from '../data/restaurantData';

interface DemoCartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (cartItemId: string, delta: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onClearCart: () => void;
}

export const DemoCartDrawer: React.FC<DemoCartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  if (!isOpen) return null;

  const totalItemCount = cartItems.reduce((acc, curr) => acc + curr.quantity, 0);
  const subtotal = cartItems.reduce(
    (acc, curr) => acc + curr.unitPrice * curr.quantity,
    0
  );

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-4 sm:pl-10">
        <div
          className="w-full max-w-md bg-white dark:bg-[#121815] shadow-2xl flex flex-col border-l border-stone-200 dark:border-stone-800"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Drawer Header */}
          <div className="p-6 border-b border-stone-200 dark:border-stone-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#0D3824]/10 dark:bg-[#C59B27]/15 flex items-center justify-center text-[#0D3824] dark:text-[#C59B27]">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-serif-luxury text-xl font-bold text-stone-900 dark:text-stone-100">
                  Menu Selection Cart
                </h2>
                <span className="text-xs text-stone-500 dark:text-stone-400">
                  {totalItemCount} {totalItemCount === 1 ? 'item' : 'items'} selected
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-lg text-stone-500 hover:text-stone-900 dark:hover:text-white hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
              aria-label="Close cart drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
            {cartItems.length === 0 ? (
              <div className="text-center py-20 px-4 space-y-3">
                <div className="w-12 h-12 rounded-full bg-stone-100 dark:bg-stone-800 flex items-center justify-center mx-auto text-stone-400">
                  <ShoppingBag className="w-6 h-6" />
                </div>
                <h3 className="font-serif-luxury text-lg font-bold text-stone-800 dark:text-stone-200">
                  Your menu selection cart is empty
                </h3>
                <p className="text-xs text-stone-500 dark:text-stone-400 max-w-xs mx-auto">
                  Browse the menu and click "Add" on any Mughal's Dastarkhwan delicacy to build your provisional selection.
                </p>
                <button
                  onClick={onClose}
                  className="mt-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#0D3824] dark:text-[#C59B27] border border-current rounded-md hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors"
                >
                  Explore Menu
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {cartItems.map((cItem) => {
                  const dishPhoto = resolveDishImage(cItem.item);

                  return (
                    <div
                      key={cItem.cartItemId}
                      className="p-3 sm:p-3.5 rounded-xl border border-stone-200/80 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-900/40 flex items-center justify-between gap-3"
                    >
                      {/* Dish Photo Thumbnail */}
                      <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden bg-stone-100 dark:bg-stone-800 shrink-0 border border-stone-200 dark:border-stone-700 shadow-2xs">
                        <img
                          src={dishPhoto}
                          alt={cItem.item.name}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                          loading="lazy"
                          onError={(e) => {
                            const target = e.currentTarget;
                            const stage = parseInt(target.dataset.stage || '0', 10);
                            const cleanName = dishPhoto.split('/').pop()?.split('?')[0] || '';
                            if (stage === 0 && cleanName) {
                              target.dataset.stage = '1';
                              target.src = `/images/${cleanName}`;
                            } else if (stage === 1 && cleanName) {
                              target.dataset.stage = '2';
                              target.src = `/assets/images/${cleanName}`;
                            }
                          }}
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-xs border shrink-0 flex items-center justify-center ${
                              cItem.item.isVegetarian
                                ? 'border-emerald-600 bg-emerald-600'
                                : 'border-red-600 bg-red-600'
                            }`}
                          />
                          <h4 className="text-xs sm:text-sm font-semibold text-stone-900 dark:text-stone-100 truncate">
                            {cItem.item.name}
                          </h4>
                        </div>
                        <div className="flex items-center gap-2 text-[11px] sm:text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                          {cItem.portion && (
                            <span className="font-medium text-[#C59B27]">
                              {cItem.portion}
                            </span>
                          )}
                          <span>₹{cItem.unitPrice}</span>
                        </div>
                      </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2 shrink-0">
                      <div className="flex items-center border border-stone-200 dark:border-stone-700 rounded-lg overflow-hidden bg-white dark:bg-stone-800">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(cItem.cartItemId, -1)}
                          className="p-1.5 text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-700 transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-7 text-center text-xs font-semibold tabular-nums text-stone-900 dark:text-stone-100">
                          {cItem.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(cItem.cartItemId, 1)}
                          className="p-1.5 text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-700 transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Line Item Total */}
                      <span className="w-14 text-right text-xs font-bold tabular-nums text-stone-900 dark:text-stone-100">
                        ₹{cItem.unitPrice * cItem.quantity}
                      </span>

                      {/* Remove Button */}
                      <button
                        type="button"
                        onClick={() => onRemoveItem(cItem.cartItemId)}
                        className="p-1 text-stone-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
              </div>
            )}
          </div>

          {/* Drawer Footer with Subtotal & Actions */}
          {cartItems.length > 0 && (
            <div className="p-6 border-t border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-[#151C18] space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400">
                  <span>Selected Dishes ({totalItemCount})</span>
                  <span className="tabular-nums">₹{subtotal}</span>
                </div>
                <div className="flex items-center justify-between text-base font-bold text-stone-900 dark:text-stone-100 pt-1 border-t border-stone-200 dark:border-stone-800">
                  <span>Estimated Menu Subtotal</span>
                  <span className="font-serif-luxury text-xl text-[#0D3824] dark:text-[#E8D092] tabular-nums">
                    ₹{subtotal}
                  </span>
                </div>
                <p className="text-[11px] text-stone-400 dark:text-stone-500 italic">
                  * Applicable taxes, packaging, or service charges may vary at the venue.
                </p>
              </div>

              {/* Direct Telephone Action Only - Absolutely NO checkout or payment */}
              <div className="space-y-2 pt-2">
                <a
                  href={RESTAURANT_INFO.phoneTel}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-semibold uppercase tracking-wider text-white bg-[#0D3824] hover:bg-[#072417] dark:bg-[#C59B27] dark:hover:bg-[#B38A1E] dark:text-[#0E1310] transition-colors shadow-sm"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call to Inquire / Order: 0522 4044777</span>
                </a>

                <button
                  type="button"
                  onClick={onClearCart}
                  className="w-full py-2 text-xs font-medium text-stone-500 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                >
                  Clear Selection
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
