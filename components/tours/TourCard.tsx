import Link from 'next/link';
import React from 'react';
import type { TourPackage } from '@/data/tours';
import ImageSpace from '@/components/ui/ImageSpace';
import CtaButton from '@/components/ui/CtaButton';

/**
 * TourCard — package card with baked ScrollReveal scale/tilt entrance,
 * ImageSpace slot + legibility fade, customizable badge, destinations, and CtaButton.
 */
export default function TourCard({ tour }: { tour: TourPackage }) {
  return (
    <div
      style={{
        willChange: 'transform',
        opacity: '0.9',
        transform: 'scale(0.92) rotate(-1deg)',
      }}
      data-reveal-to="rotate(0deg)"
      className="h-full"
    >
      <Link
        href={`/tours/${tour.slug}`}
        className="lil-card-hover group flex h-full flex-col overflow-hidden rounded-[24px] border border-[#D4E8DA] bg-white p-3 shadow-[0_2px_5px_rgba(14,42,35,0.05),0_14px_30px_-8px_rgba(14,42,35,0.14)] no-underline"
      >
        {/* Photo slot with Travel-Sample legibility gradient & corner pills */}
        <div className="relative h-[230px] w-full overflow-hidden rounded-[16px]">
          <ImageSpace
            src={tour.imageSrc}
            label={tour.imageLabel}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
            ratio="4:3 · Package Cover"
            tone={tour.imageTone}
            legibilityFade
            badgePosition="top-right"
            className="h-full w-full"
          />
          <div className="absolute top-3 left-3 z-20 flex flex-wrap gap-1.5">
            <span className="rounded-full bg-[#FECE04] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0E2A23] shadow-sm">
              {tour.category}
            </span>
            {tour.customizable && (
              <span className="rounded-full bg-[#0E2A23]/85 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#FFF8EB] backdrop-blur-sm">
                Customizable
              </span>
            )}
          </div>
          <div className="absolute inset-x-0 bottom-0 z-20 p-4">
            <p className="truncate text-xs font-bold uppercase tracking-wider text-[#FECE04]">
              {tour.region}
            </p>
            <h3 className="font-display mt-0.5 text-xl font-extrabold leading-tight text-white">
              {tour.title}
            </h3>
          </div>
        </div>

        {/* Essential package details */}
        <div className="flex flex-1 flex-col justify-between gap-4 p-3 pt-4">
          <div className="space-y-3">
            <p className="text-sm leading-relaxed text-[#2D5E46]">{tour.subtitle}</p>
            <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#EFF8F1] p-3 text-xs font-bold text-[#0E2A23]">
              <div>
                <span className="block text-[10px] uppercase tracking-wider text-[#0B7A35]">
                  Duration
                </span>
                {tour.duration}
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-wider text-[#0B7A35]">
                  Flexibility
                </span>
                {tour.customizable ? '100% Customizable' : tour.groupSize}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#D4E8DA] pt-3">
            <div>
              <span className="block text-[10px] font-bold uppercase tracking-wider text-[#2D5E46]">
                Package Price
              </span>
              <span className="font-display text-base font-extrabold text-[#0B7A35]">
                {tour.priceFrom}
              </span>
            </div>
            <CtaButton as="span" tone="green">
              View Package
            </CtaButton>
          </div>
        </div>
      </Link>
    </div>
  );
}
