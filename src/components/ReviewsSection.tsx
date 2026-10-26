import React, { useState } from 'react';
import { Star, CheckCircle, ThumbsUp, Quote, MessageSquare } from 'lucide-react';
import { RESTAURANT_RATING, RestaurantReview } from '../data/restaurantData';

export const ReviewsSection: React.FC = () => {
  const [filterRating, setFilterRating] = useState<number | 'ALL'>('ALL');

  const filteredReviews = RESTAURANT_RATING.reviews.filter((r) =>
    filterRating === 'ALL' ? true : r.rating === filterRating
  );

  return (
    <section id="reviews" className="py-16 sm:py-24 bg-[#FAF8F5] dark:bg-[#0E1310] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-14">
          <p className="text-xs uppercase tracking-[0.25em] font-semibold text-[#C59B27]">
            Diner Trust & Public Directory Feedback
          </p>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0D3824] dark:text-[#F3F7F5]">
            Ratings & Diner Reviews
          </h2>
          <div className="w-16 h-0.5 bg-[#C59B27] mx-auto mt-4" />
          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 pt-2">
            Loved across Lucknow for its signature Awadhi flavors. Backed by an established <strong className="text-stone-900 dark:text-white">4.2 / 5.0</strong> rating from over <strong className="text-stone-900 dark:text-white">11,206 public customer reviews</strong>.
          </p>
        </div>

        {/* Rating Overview & Metrics Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14 items-stretch">
          
          {/* Main Score & Star Bar Card */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#141A16] border border-stone-200/80 dark:border-stone-800 shadow-sm flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-wider font-semibold text-stone-400">
                Overall Public Rating
              </span>

              <div className="flex items-baseline gap-4">
                <span className="font-serif-luxury text-6xl font-bold text-[#0D3824] dark:text-[#E8D092] tabular-nums">
                  {RESTAURANT_RATING.averageRating}
                </span>
                <div>
                  <div className="flex items-center text-amber-500 mb-1">
                    {[1, 2, 3, 4].map((star) => (
                      <Star key={star} className="w-5 h-5 fill-amber-400 text-amber-400" />
                    ))}
                    {/* Partial star for 4.2 */}
                    <div className="relative w-5 h-5">
                      <Star className="w-5 h-5 text-stone-300 dark:text-stone-600" />
                      <div className="absolute inset-0 overflow-hidden w-[20%]">
                        <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                      </div>
                    </div>
                  </div>
                  <p className="text-xs font-semibold text-stone-700 dark:text-stone-300">
                    4.2 out of 5.0
                  </p>
                  <p className="text-xs text-stone-500 dark:text-stone-400">
                    Based on {RESTAURANT_RATING.displayTotal} recorded reviews
                  </p>
                </div>
              </div>

              {/* Star Distribution Progress Bars */}
              <div className="pt-4 border-t border-stone-100 dark:border-stone-800 space-y-2">
                {RESTAURANT_RATING.starDistribution.map((dist) => (
                  <div key={dist.stars} className="flex items-center gap-3 text-xs">
                    <span className="w-12 text-stone-500 dark:text-stone-400 shrink-0 tabular-nums">
                      {dist.stars} Star
                    </span>
                    <div className="flex-1 h-2 bg-stone-100 dark:bg-stone-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#C59B27] rounded-full"
                        style={{ width: `${dist.percentage}%` }}
                      />
                    </div>
                    <span className="w-8 text-right font-medium text-stone-600 dark:text-stone-300 tabular-nums">
                      {dist.percentage}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 mt-4 border-t border-stone-100 dark:border-stone-800/80 text-[11px] text-stone-400 dark:text-stone-500">
              {RESTAURANT_RATING.sourceText}
            </div>
          </div>

          {/* Sub-Rating Highlights & Trust Pillars */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {RESTAURANT_RATING.subRatings.map((sub) => (
                <div
                  key={sub.label}
                  className="p-5 rounded-xl bg-white dark:bg-[#141A16] border border-stone-200/80 dark:border-stone-800 shadow-2xs flex items-center justify-between"
                >
                  <div className="space-y-1">
                    <h3 className="text-xs font-semibold text-stone-700 dark:text-stone-200">
                      {sub.label}
                    </h3>
                    <div className="flex items-center text-amber-500">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className={`w-3.5 h-3.5 ${
                            s <= Math.floor(sub.score)
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-stone-300 dark:text-stone-700'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <span className="font-serif-luxury text-2xl font-bold text-[#0D3824] dark:text-[#E8D092] tabular-nums">
                    {sub.score}
                  </span>
                </div>
              ))}

              {/* Special Recognition Pillar */}
              <div className="p-5 rounded-xl bg-[#0D3824]/5 dark:bg-[#C59B27]/10 border border-[#0D3824]/20 dark:border-[#C59B27]/30 shadow-2xs flex items-center justify-between">
                <div className="space-y-1">
                  <h3 className="text-xs font-semibold text-[#0D3824] dark:text-[#E8D092]">
                    Lucknow Landmark
                  </h3>
                  <p className="text-[11px] text-stone-600 dark:text-stone-300">
                    Novelty Cinema Building, Kaiserbagh
                  </p>
                </div>
                <div className="w-11 h-11 rounded-full bg-[#0D3824] dark:bg-[#C59B27] text-white dark:text-[#0E1310] flex items-center justify-center font-serif-luxury font-bold text-xs">
                  11.2k
                </div>
              </div>
            </div>

            {/* Quote Strip */}
            <div className="p-5 rounded-xl bg-stone-100 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 flex items-start gap-3.5">
              <Quote className="w-6 h-6 text-[#C59B27] shrink-0 mt-0.5 opacity-80" />
              <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 italic leading-relaxed">
                "One of the landmark culinary stops in Lucknow for Galawati Kababs, Roomali Roti, and rich Awadhi kormas. A staple recommendation for anyone visiting Kaiserbagh."
              </p>
            </div>
          </div>

        </div>

        {/* Filter Reviews by Star */}
        <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-stone-200 dark:border-stone-800 flex-wrap">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-[#C59B27]" />
            <h3 className="font-serif-luxury text-lg font-bold text-stone-900 dark:text-stone-100">
              Verified Diner Experiences
            </h3>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto text-xs">
            <button
              onClick={() => setFilterRating('ALL')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                filterRating === 'ALL'
                  ? 'bg-[#0D3824] text-white dark:bg-[#C59B27] dark:text-[#0E1310]'
                  : 'bg-white dark:bg-stone-800 text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-700'
              }`}
            >
              All Reviews ({RESTAURANT_RATING.reviews.length})
            </button>
            <button
              onClick={() => setFilterRating(5)}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-colors flex items-center gap-1 ${
                filterRating === 5
                  ? 'bg-[#0D3824] text-white dark:bg-[#C59B27] dark:text-[#0E1310]'
                  : 'bg-white dark:bg-stone-800 text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-700'
              }`}
            >
              <span>5 Stars</span>
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            </button>
            <button
              onClick={() => setFilterRating(4)}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-colors flex items-center gap-1 ${
                filterRating === 4
                  ? 'bg-[#0D3824] text-white dark:bg-[#C59B27] dark:text-[#0E1310]'
                  : 'bg-white dark:bg-stone-800 text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-700'
              }`}
            >
              <span>4 Stars</span>
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            </button>
          </div>
        </div>

        {/* Customer Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReviews.map((rev: RestaurantReview) => (
            <div
              key={rev.id}
              className="p-6 rounded-2xl bg-white dark:bg-[#141A16] border border-stone-200/80 dark:border-stone-800 shadow-2xs hover:shadow-md transition-shadow flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                {/* Author & Rating Stars */}
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-stone-900 dark:text-stone-100 flex items-center gap-1.5">
                      <span>{rev.author}</span>
                      {rev.verifiedDiner && (
                        <span title="Verified Diner">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                        </span>
                      )}
                    </h4>
                    <span className="text-[11px] text-stone-400">{rev.date}</span>
                  </div>

                  <div className="flex items-center text-amber-500">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-3.5 h-3.5 ${
                          star <= rev.rating
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-stone-200 dark:text-stone-700'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Comment Text */}
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                  "{rev.comment}"
                </p>
              </div>

              {/* Highlight Dish Tag */}
              <div className="pt-3 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between text-xs">
                <span className="text-stone-400 text-[11px]">Recommended:</span>
                <span className="font-semibold text-[#0D3824] dark:text-[#E8D092] truncate max-w-[200px]">
                  {rev.highlightDish}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
