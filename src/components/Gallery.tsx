import React, { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { RESTAURANT_GALLERY, GalleryImage } from '../data/restaurantData';

export const Gallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Exterior' | 'Interior' | 'Specialty Food'>('All');
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const displayedImages = RESTAURANT_GALLERY.filter((img) =>
    activeCategory === 'All' ? true : img.category === activeCategory
  );

  const handlePrev = useCallback(() => {
    if (selectedImageIndex === null) return;
    setSelectedImageIndex((prev) =>
      prev! > 0 ? prev! - 1 : displayedImages.length - 1
    );
  }, [selectedImageIndex, displayedImages.length]);

  const handleNext = useCallback(() => {
    if (selectedImageIndex === null) return;
    setSelectedImageIndex((prev) =>
      prev! < displayedImages.length - 1 ? prev! + 1 : 0
    );
  }, [selectedImageIndex, displayedImages.length]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImageIndex === null) return;
      if (e.key === 'Escape') setSelectedImageIndex(null);
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImageIndex, handlePrev, handleNext]);

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-stone-50 dark:bg-[#121815] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-10">
          <p className="text-xs uppercase tracking-[0.25em] font-semibold text-[#C59B27]">
            Visual Moments & Architecture
          </p>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0D3824] dark:text-[#F3F7F5]">
            The Dastarkhwan Gallery
          </h2>
          <div className="w-16 h-0.5 bg-[#C59B27] mx-auto mt-4" />
          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 pt-2">
            A glimpse into the Kaiserbagh exterior, royal dining interiors, and authentic Awadhi culinary presentations.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex items-center justify-center gap-2 mb-10 overflow-x-auto pb-2">
          {(['All', 'Specialty Food', 'Interior', 'Exterior'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setSelectedImageIndex(null);
              }}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors whitespace-nowrap ${
                activeCategory === cat
                  ? 'bg-[#0D3824] text-white dark:bg-[#C59B27] dark:text-[#0E1310] shadow-sm'
                  : 'bg-white dark:bg-stone-800 text-stone-600 dark:text-stone-300 hover:text-stone-900 border border-stone-200 dark:border-stone-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedImages.map((image, idx) => (
            <div
              key={image.id}
              onClick={() => setSelectedImageIndex(idx)}
              className="group relative rounded-xl overflow-hidden bg-stone-200 dark:bg-stone-800 aspect-4/3 cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <img
                src={image.src}
                alt={image.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (!target.dataset.tried) {
                    target.dataset.tried = '1';
                    const filename = image.src.split('/').pop();
                    target.src = `/images/${filename}`;
                  }
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              
              {/* Expand Icon */}
              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/40 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4" />
              </div>

              {/* Caption */}
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <span className="text-[10px] uppercase tracking-wider text-[#DFBE65] font-semibold block mb-0.5">
                  {image.category}
                </span>
                <h3 className="font-serif-luxury text-base font-bold leading-tight">
                  {image.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedImageIndex !== null && displayedImages[selectedImageIndex] && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4 sm:p-8 animate-in fade-in duration-200"
            onClick={() => setSelectedImageIndex(null)}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedImageIndex(null)}
              className="absolute top-5 right-5 z-50 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Close Lightbox (Esc)"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Prev Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Previous Image (Left arrow)"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Next Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Next Image (Right arrow)"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Image & Caption Container */}
            <div
              className="relative max-w-4xl max-h-[85vh] flex flex-col items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={displayedImages[selectedImageIndex].src}
                alt={displayedImages[selectedImageIndex].title}
                className="max-h-[70vh] w-auto max-w-full rounded-lg object-contain shadow-2xl"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (!target.dataset.tried) {
                    target.dataset.tried = '1';
                    const filename = displayedImages[selectedImageIndex].src.split('/').pop();
                    target.src = `/images/${filename}`;
                  }
                }}
              />
              
              <div className="mt-4 text-center text-white max-w-xl px-4 space-y-1">
                <span className="text-[11px] uppercase tracking-widest text-[#C59B27] font-semibold">
                  {displayedImages[selectedImageIndex].category} · {selectedImageIndex + 1} / {displayedImages.length}
                </span>
                <h3 className="font-serif-luxury text-xl font-bold">
                  {displayedImages[selectedImageIndex].title}
                </h3>
                <p className="text-xs text-stone-300">
                  {displayedImages[selectedImageIndex].caption}
                </p>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
