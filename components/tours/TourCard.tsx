import Link from 'next/link';
import React from 'react';
import type { TourPackage } from '@/data/tours';
import ImageSpace from '@/components/ui/ImageSpace';
import CtaButton from '@/components/ui/CtaButton';

/**
 * TourCard — balanced package card with clean photography, centered & padded
 * editorial text below the photo, and aligned bottom price + CTA bar.
 */
export default function TourCard({
  tour,
  showPrice = true,
  compact = false,
}: {
  tour: TourPackage;
  showPrice?: boolean;
  compact?: boolean;
}) {
  const showFooterPrice = showPrice && !compact;

  return (
    <div
      style={{
        willChange: 'transform',
        opacity: '0.9',
        transform: 'scale(0.94)',
      }}
      data-reveal-to="scale(1)"
      className="h-full w-full min-w-0"
    >
      <Link
        href={`/tours/${tour.slug}`}
        className="lil-card-hover group flex h-full w-full min-w-0 flex-col rounded-[22px] border border-[#D4E8DA]/80 bg-white p-3.5 shadow-[0_6px_24px_-10px_rgba(14,42,35,0.1)] no-underline"
      >
        {/* Clean unobstructed photo */}
        <div className="relative h-[220px] w-full min-w-0 overflow-hidden rounded-[16px] bg-[#0E2A23]">
          <ImageSpace
            src={tour.imageSrc}
            label={tour.imageLabel}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
            ratio="4:3 · Package Cover"
            tone={tour.imageTone}
            badgePosition="top-right"
            className="h-full w-full"
          />
          {tour.popular && (
            <span className="absolute top-3 left-3 z-20 rounded-full bg-[#FECE04] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#0E2A23] shadow-sm">
              Most Popular
            </span>
          )}
        </div>

        {/* Centered editorial text with comfortable horizontal padding */}
        <div className="flex min-w-0 flex-1 flex-col px-2.5 pt-5 pb-1.5 text-center sm:px-3">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0B7A35]">
            {tour.duration}
            {!compact && tour.customizable ? ' · 100% Customizable' : ''}
          </p>

          <h3
            className={`font-display mt-1.5 text-xl font-extrabold leading-snug text-[#0E2A23] transition-colors group-hover:text-[#0B7A35] ${
              compact ? 'flex-1' : ''
            }`}
          >
            {tour.title}
          </h3>

          {!compact && (
            <>
              <p className="mt-1.5 line-clamp-2 break-words text-xs font-semibold leading-relaxed text-[#2D5E46]/80">
                {tour.region}
              </p>

              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#2D5E46]">
                {tour.subtitle}
              </p>
            </>
          )}

          <div
            className={`mt-5 flex flex-wrap items-center gap-2 border-t border-[#D4E8DA] pt-3.5 ${
              showFooterPrice ? 'justify-between text-left' : 'justify-center'
            }`}
          >
            {showFooterPrice && (
              <div className="min-w-0">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#2D5E46]/75">
                  Package Price
                </span>
                <span className="font-display whitespace-nowrap text-base font-extrabold text-[#0B7A35]">
                  {tour.priceFrom}
                </span>
              </div>
            )}
            <CtaButton as="span" tone="green" className="shrink-0 !gap-1.5 !pl-3.5 text-xs sm:text-[13px]">
              View Package
            </CtaButton>
          </div>
        </div>
      </Link>
    </div>
  );
}
