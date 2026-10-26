import React, { useState, useEffect, useCallback } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Maximize2, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  X, 
  BookOpen, 
  Sparkles, 
  CheckCircle2, 
  Eye
} from 'lucide-react';
import { MENU_CARDS, MenuCard } from '../data/menuCardsData';

export const FullMenuCardSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [zoomLevel, setZoomLevel] = useState(1);

  // Touch swipe states
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchStartY, setTouchStartY] = useState<number | null>(null);
  const [lightboxTouchStartX, setLightboxTouchStartX] = useState<number | null>(null);

  const activeCard = MENU_CARDS[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % MENU_CARDS.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + MENU_CARDS.length) % MENU_CARDS.length);
  };

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setZoomLevel(1);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setZoomLevel(1);
  };

  const handleLightboxNext = useCallback(() => {
    setLightboxIndex((prev) => (prev + 1) % MENU_CARDS.length);
    setZoomLevel(1);
  }, []);

  const handleLightboxPrev = useCallback(() => {
    setLightboxIndex((prev) => (prev - 1 + MENU_CARDS.length) % MENU_CARDS.length);
    setZoomLevel(1);
  }, []);

  // Main carousel swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.targetTouches[0].clientX);
    setTouchStartY(e.targetTouches[0].clientY);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null || touchStartY === null) return;
    const endX = e.changedTouches[0].clientX;
    const endY = e.changedTouches[0].clientY;
    const diffX = touchStartX - endX;
    const diffY = touchStartY - endY;
    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 40) {
      if (diffX > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    setTouchStartX(null);
    setTouchStartY(null);
  };

  // Lightbox swipe handlers
  const handleLightboxTouchStart = (e: React.TouchEvent) => {
    if (zoomLevel > 1) return;
    setLightboxTouchStartX(e.targetTouches[0].clientX);
  };

  const handleLightboxTouchEnd = (e: React.TouchEvent) => {
    if (lightboxTouchStartX === null || zoomLevel > 1) return;
    const endX = e.changedTouches[0].clientX;
    const diffX = lightboxTouchStartX - endX;
    if (Math.abs(diffX) > 40) {
      if (diffX > 0) {
        handleLightboxNext();
      } else {
        handleLightboxPrev();
      }
    }
    setLightboxTouchStartX(null);
  };

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (!lightboxOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') handleLightboxNext();
      if (e.key === 'ArrowLeft') handleLightboxPrev();
      if (e.key === '+' || e.key === '=') setZoomLevel((z) => Math.min(z + 0.3, 3));
      if (e.key === '-') setZoomLevel((z) => Math.max(z - 0.3, 0.8));
      if (e.key === '0') setZoomLevel(1);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, handleLightboxNext, handleLightboxPrev]);

  return (
    <section id="full-menu" className="py-16 sm:py-24 bg-[#F5EEDB] dark:bg-[#120307] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#580F1E]/10 dark:bg-[#D4AF37]/15 border border-[#580F1E]/20 dark:border-[#D4AF37]/30 text-xs font-semibold uppercase tracking-[0.2em] text-[#580F1E] dark:text-[#E8D092]">
            <BookOpen className="w-3.5 h-3.5 text-[#C59B27]" />
            <span>Official Price Source of Truth</span>
          </div>

          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#4A0A17] dark:text-[#FAF4E6]">
            Complete Menu Card
          </h2>
          
          <div className="flex items-center justify-center gap-3 pt-1">
            <div className="w-12 h-0.5 bg-[#C59B27]/40" />
            <Sparkles className="w-4 h-4 text-[#C59B27]" />
            <div className="w-12 h-0.5 bg-[#C59B27]/40" />
          </div>

          <p className="text-sm sm:text-base text-stone-700 dark:text-stone-300 max-w-2xl mx-auto leading-relaxed pt-2">
            Browse high-resolution scans of the 3 original physical restaurant menu cards. Click any menu card to open full-screen zoom inspection.
          </p>
        </div>

        {/* Quick Menu Card Navigation Tabs */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-3 mb-8 scrollbar-none max-w-full px-1">
          {MENU_CARDS.map((card, idx) => (
            <button
              key={card.id}
              onClick={() => setCurrentIndex(idx)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold tracking-wide transition-all whitespace-nowrap cursor-pointer border ${
                currentIndex === idx
                  ? 'bg-[#580F1E] dark:bg-[#78162B] text-white border-[#C59B27] shadow-md scale-102'
                  : 'bg-white/80 dark:bg-[#22060C] text-stone-700 dark:text-stone-300 border-[#580F1E]/15 dark:border-white/10 hover:border-[#C59B27]'
              }`}
            >
              <span>{card.badge}</span>
              <span className="hidden md:inline ml-1 text-[11px] opacity-80">· {card.title}</span>
            </button>
          ))}
        </div>

        {/* Carousel Showcase Card */}
        <div className="max-w-5xl mx-auto bg-white dark:bg-[#1E060D] rounded-3xl border border-[#580F1E]/20 dark:border-[#D4AF37]/30 shadow-2xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            
            {/* Left: Menu Card Interactive Visual with Zoom Button & Swipe Support */}
            <div 
              className="lg:col-span-7 relative bg-[#FAF6EE] dark:bg-[#150409] p-4 sm:p-8 flex flex-col items-center justify-center min-h-[460px] sm:min-h-[580px] border-b lg:border-b-0 lg:border-r border-[#580F1E]/15 dark:border-white/10 overflow-hidden group select-none"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              
              <div 
                className="relative max-w-sm w-full rounded-2xl overflow-hidden shadow-2xl border border-[#C59B27]/40 cursor-zoom-in group/img"
                onClick={() => openLightbox(currentIndex)}
              >
                <img
                  src={activeCard.image}
                  alt={activeCard.title}
                  className="w-full h-auto object-cover group-hover/img:scale-102 transition-transform duration-500"
                  loading="eager"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (!target.dataset.tried) {
                      target.dataset.tried = '1';
                      const filename = activeCard.image.split('/').pop();
                      target.src = `/images/${filename}`;
                    } else if (target.dataset.tried === '1') {
                      target.dataset.tried = '2';
                      const filename = activeCard.image.split('/').pop();
                      target.src = `/src/assets/images/${filename}`;
                    }
                  }}
                />

                {/* Hover overlay with Zoom prompt */}
                <div className="absolute inset-0 bg-[#4A0A17]/30 backdrop-blur-[1px] opacity-0 group-hover/img:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 text-white">
                  <div className="w-14 h-14 rounded-full bg-[#580F1E]/90 border border-[#D4AF37] flex items-center justify-center shadow-lg">
                    <Maximize2 className="w-6 h-6 text-[#E8D092]" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider bg-black/60 px-3 py-1 rounded-full">
                    Click to Zoom Fullscreen
                  </span>
                </div>

                {/* Subtle corner badge */}
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#580F1E] text-white text-xs font-bold border border-[#C59B27] shadow-md">
                  {activeCard.badge}
                </span>

                {/* Mobile Swipe Hint badge inside image */}
                <div className="sm:hidden absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-black/75 backdrop-blur-sm text-[10px] text-[#E8D092] font-semibold flex items-center gap-1 shadow-md pointer-events-none">
                  <span>👈 Swipe to Change 👉</span>
                </div>
              </div>

              {/* Prev / Next Carousel Controls over Image */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-white/90 dark:bg-[#250810]/90 text-[#580F1E] dark:text-[#E8D092] hover:bg-[#580F1E] hover:text-white dark:hover:bg-[#C59B27] dark:hover:text-black border border-[#580F1E]/20 dark:border-[#D4AF37]/40 shadow-lg transition-all cursor-pointer z-10"
                aria-label="Previous menu card"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-white/90 dark:bg-[#250810]/90 text-[#580F1E] dark:text-[#E8D092] hover:bg-[#580F1E] hover:text-white dark:hover:bg-[#C59B27] dark:hover:text-black border border-[#580F1E]/20 dark:border-[#D4AF37]/40 shadow-lg transition-all cursor-pointer z-10"
                aria-label="Next menu card"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Pagination Dots below image */}
              <div className="flex items-center gap-2 pt-4">
                {MENU_CARDS.map((_, dotIdx) => (
                  <button
                    key={dotIdx}
                    onClick={(e) => {
                      e.stopPropagation();
                      setCurrentIndex(dotIdx);
                    }}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      currentIndex === dotIdx ? 'w-8 bg-[#580F1E] dark:bg-[#C59B27]' : 'w-2.5 bg-stone-300 dark:bg-stone-700 hover:bg-stone-400'
                    }`}
                    aria-label={`Go to menu card ${dotIdx + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Right: Detailed Card Information & Section Index */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 border-b border-[#580F1E]/15 dark:border-white/10 pb-3">
                  <span className="text-xs uppercase tracking-widest font-bold text-[#C59B27]">
                    Card {currentIndex + 1} of {MENU_CARDS.length}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#580F1E]/10 dark:bg-[#D4AF37]/20 text-[#580F1E] dark:text-[#E8D092] text-xs font-semibold">
                    {activeCard.badge}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#4A0A17] dark:text-[#FAF4E6]">
                    {activeCard.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#78162B] dark:text-[#E8D092] font-medium">
                    {activeCard.subtitle}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                  {activeCard.description}
                </p>

                {/* Categories Covered Checklist */}
                <div className="pt-2 space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#580F1E] dark:text-[#DFBE65] block">
                    Sections on this Menu Card:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {activeCard.categoriesCovered.map((cat, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-stone-700 dark:text-stone-200">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#C59B27] shrink-0" />
                        <span className="truncate">{cat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Highlights */}
                <div className="pt-2 p-3.5 rounded-xl bg-[#FAF6EE] dark:bg-[#150409] border border-[#580F1E]/15 dark:border-[#D4AF37]/20 space-y-1.5">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#78162B] dark:text-[#E8D092] block">
                    Key Highlights:
                  </span>
                  <ul className="text-xs text-stone-600 dark:text-stone-300 space-y-1 list-disc list-inside">
                    {activeCard.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-[#580F1E]/15 dark:border-white/10 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => openLightbox(currentIndex)}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-semibold uppercase tracking-wider text-white bg-[#580F1E] hover:bg-[#78162B] dark:bg-[#C59B27] dark:hover:bg-[#DFBE65] dark:text-[#1A050B] transition-colors shadow-md cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                  <span>View & Zoom Card</span>
                </button>
                
                <a
                  href="#popular"
                  className="inline-flex items-center justify-center py-3 px-4 rounded-xl text-xs font-semibold uppercase tracking-wider text-[#580F1E] dark:text-[#E8D092] border border-[#580F1E]/30 dark:border-[#D4AF37]/40 hover:bg-[#580F1E]/5 dark:hover:bg-white/5 transition-colors"
                >
                  Popular Dishes
                </a>
              </div>

            </div>

          </div>
        </div>

      </div>

      {/* Lightbox / Zoom Modal */}
      {lightboxOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col justify-between animate-in fade-in duration-200"
          onClick={closeLightbox}
        >
          {/* Top Control Bar */}
          <div 
            className="p-3 sm:p-4 bg-black/75 border-b border-white/15 flex items-center justify-between text-white shrink-0 z-10 gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0 flex-1">
              <h4 className="font-serif-luxury text-sm sm:text-lg font-bold text-[#E8D092] truncate">
                {MENU_CARDS[lightboxIndex].title}
              </h4>
              <p className="text-[11px] sm:text-xs text-stone-300 truncate">
                {MENU_CARDS[lightboxIndex].subtitle} · ({lightboxIndex + 1} of {MENU_CARDS.length})
              </p>
            </div>

            {/* Zoom & Close Toolbar */}
            <div className="flex items-center gap-1 sm:gap-2 shrink-0">
              <button
                onClick={() => setZoomLevel((z) => Math.max(z - 0.25, 0.75))}
                className="p-1.5 sm:p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                title="Zoom Out (-)"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              
              <span className="text-[11px] sm:text-xs font-mono tabular-nums px-1 sm:px-2 text-stone-300">
                {Math.round(zoomLevel * 100)}%
              </span>

              <button
                onClick={() => setZoomLevel((z) => Math.min(z + 0.25, 3))}
                className="p-1.5 sm:p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                title="Zoom In (+)"
              >
                <ZoomIn className="w-4 h-4" />
              </button>

              <button
                onClick={() => setZoomLevel(1)}
                className="p-1.5 sm:p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer hidden sm:inline-flex"
                title="Reset Zoom (0)"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <button
                onClick={closeLightbox}
                className="p-1.5 sm:p-2 ml-1 sm:ml-2 rounded-lg bg-red-600/80 hover:bg-red-600 text-white transition-colors cursor-pointer"
                aria-label="Close fullscreen view"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>

          {/* Centered Image with Zooming & Swipe Support */}
          <div 
            className="flex-1 overflow-auto flex flex-col items-center justify-center p-2 sm:p-8 select-none relative"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleLightboxTouchStart}
            onTouchEnd={handleLightboxTouchEnd}
          >
            <div 
              className="transition-transform duration-200 ease-out origin-center max-w-full"
              style={{ transform: `scale(${zoomLevel})` }}
            >
              <img
                src={MENU_CARDS[lightboxIndex].image}
                alt={MENU_CARDS[lightboxIndex].title}
                className="max-h-[75vh] sm:max-h-[80vh] w-auto max-w-full object-contain rounded-xl shadow-2xl border border-white/20 pointer-events-none"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (!target.dataset.tried) {
                    target.dataset.tried = '1';
                    const filename = MENU_CARDS[lightboxIndex].image.split('/').pop();
                    target.src = `/images/${filename}`;
                  } else if (target.dataset.tried === '1') {
                    target.dataset.tried = '2';
                    const filename = MENU_CARDS[lightboxIndex].image.split('/').pop();
                    target.src = `/src/assets/images/${filename}`;
                  }
                }}
              />
            </div>

            {/* Mobile swipe hint when not zoomed */}
            {zoomLevel === 1 && (
              <div className="sm:hidden mt-3 px-3 py-1 rounded-full bg-white/15 text-[#E8D092] text-[10px] font-medium tracking-wide">
                👈 Swipe Left/Right to Switch Cards 👉
              </div>
            )}
          </div>

          {/* Bottom Bar with Slide Switcher */}
          <div 
            className="p-3 bg-black/60 border-t border-white/15 flex items-center justify-between text-white shrink-0 z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={handleLightboxPrev}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous Card</span>
            </button>

            {/* Thumbnail dots */}
            <div className="flex items-center gap-2">
              {MENU_CARDS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setLightboxIndex(i);
                    setZoomLevel(1);
                  }}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    lightboxIndex === i ? 'w-6 bg-[#C59B27]' : 'bg-white/40 hover:bg-white/70'
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleLightboxNext}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold transition-colors"
            >
              <span>Next Card</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
