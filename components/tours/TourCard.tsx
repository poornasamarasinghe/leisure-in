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
        className="lil-card-hover group flex h-full w-full min-w-0 flex-col rounded-[22px] border border-[#E3DED3] bg-white p-3.5 shadow-[0_8px_28px_-12px_rgba(11,34,28,0.08)] transition-colors hover:border-[#D4AF37]/60 no-underline"
      >
        {/* Clean unobstructed photo */}
        <div className="relative h-[220px] w-full min-w-0 overflow-hidden rounded-[16px] bg-[#0B221C]">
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
            <span className="absolute top-3 left-3 z-20 rounded-full bg-[#D4AF37] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0B221C] shadow-sm">
              Most Popular
            </span>
          )}
        </div>

        {/* Centered editorial text with comfortable horizontal padding */}
        <div className="flex min-w-0 flex-1 flex-col px-2.5 pt-5 pb-1.5 text-center sm:px-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8F6F22]">
            {tour.duration}
            {!compact && tour.customizable ? ' · 100% Customizable' : ''}
          </p>

          <h3
            className={`font-display mt-1.5 text-2xl font-medium leading-snug text-[#0B221C] transition-colors group-hover:text-[#124C36] ${
              compact ? 'flex-1' : ''
            }`}
          >
            {tour.title}
          </h3>

          {!compact && (
            <>
              <p className="mt-1.5 line-clamp-2 break-words text-xs font-medium leading-relaxed text-[#466357]/85">
                {tour.region}
              </p>

              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#466357]">
                {tour.subtitle}
              </p>
            </>
          )}

          <div
            className={`mt-5 flex flex-wrap items-center gap-2 border-t border-[#E3DED3] pt-3.5 ${
              showFooterPrice ? 'justify-between text-left' : 'justify-center'
            }`}
          >
            {showFooterPrice && (
              <div className="min-w-0">
                <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#466357]/80">
                  Package Price
                </span>
                <span className="font-display whitespace-nowrap text-lg font-semibold text-[#0B221C]">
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
