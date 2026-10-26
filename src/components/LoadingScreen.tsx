import React, { useEffect, useState } from 'react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    // Show short, refined presentation then fade out gracefully
    const timer = setTimeout(() => {
      setFading(true);
      const doneTimer = setTimeout(() => {
        onComplete();
      }, 500);
      return () => clearTimeout(doneTimer);
    }, 1100);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0D3824] text-[#FAF8F5] transition-opacity duration-500 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      role="status"
      aria-label="Loading The Mughal's Dastarkhwan"
    >
      <div className="flex flex-col items-center px-6 text-center max-w-md">
        {/* Decorative Awadhi Arch Motif */}
        <div className="w-16 h-16 mb-6 relative flex items-center justify-center">
          <div className="absolute inset-0 border border-[#C59B27]/40 rounded-full animate-ping opacity-25" />
          <div className="w-12 h-12 border-2 border-[#C59B27] rounded-full flex items-center justify-center bg-[#082618]">
            <svg
              className="w-7 h-7 text-[#C59B27] animate-pulse"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 2C7.5 7.5 4 12 4 15.5C4 19.1 7.6 22 12 22C16.4 22 20 19.1 20 15.5C20 12 16.5 7.5 12 2Z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 10V18M9.5 15.5L12 18L14.5 15.5"
              />
            </svg>
          </div>
        </div>

        <h1 className="font-serif-luxury text-3xl sm:text-4xl tracking-wider text-[#FAF8F5] font-semibold mb-2">
          The Mughal’s Dastarkhwan
        </h1>
        <p className="text-xs uppercase tracking-[0.25em] text-[#C59B27] font-medium">
          House of Mughlai Delicacies · Lucknow
        </p>

        {/* Minimal Progress Bar */}
        <div className="w-40 h-0.5 bg-[#FAF8F5]/20 mt-8 overflow-hidden rounded-full">
          <div className="w-full h-full bg-[#C59B27] origin-left animate-pulse" />
        </div>
      </div>
    </div>
  );
};
