import Image from 'next/image';
import React from 'react';

type LogoLoadingScreenProps = {
  /** Fade state for client route transitions */
  fadingOut?: boolean;
};

/**
 * LogoLoadingScreen — full-screen branded loading state displaying the
 * Leisure In Lanka Tours logo, used by app/loading.tsx and RouteTransitionLoader.
 */
export default function LogoLoadingScreen({ fadingOut = false }: LogoLoadingScreenProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading page"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#EFF8F1] px-6 text-center transition-opacity duration-200 ${
        fadingOut ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-5">
        <div className="relative flex items-center justify-center">
          <Image
            src="/leisure in logo.png"
            alt="Leisure In Lanka Tours"
            width={260}
            height={91}
            priority
            className="h-auto w-[210px] object-contain sm:w-[260px]"
          />
        </div>

        {/* Animated emerald & sun-yellow loading bar */}
        <div className="h-1.5 w-44 overflow-hidden rounded-full bg-[#D4E8DA] sm:w-52">
          <div className="h-full w-1/2 animate-[lil-loading-slide_0.95s_ease-in-out_infinite] rounded-full bg-gradient-to-r from-[#0B7A35] via-[#FECE04] to-[#0B7A35] motion-reduce:animate-none" />
        </div>

        <p className="font-display text-xs font-extrabold uppercase tracking-[0.2em] text-[#0B7A35]">
          Loading Sri Lanka Journey...
        </p>
      </div>
    </div>
  );
}
