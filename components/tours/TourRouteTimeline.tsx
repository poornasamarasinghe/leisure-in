import React from 'react';
import type { RouteStop } from '@/data/tours';

/**
 * TourRouteTimeline — vertical numbered route timeline ("Your Route") rendered
 * cleanly on the page canvas with dark markers, amber rail, and day highlights.
 */
export default function TourRouteTimeline({
  steps,
  heading = 'Your Route',
}: {
  steps: RouteStop[];
  heading?: string;
}) {
  return (
    <div className="border-t border-[#D4E8DA] pt-8">
      <h2 className="font-display text-2xl font-extrabold text-[#0E2A23] sm:text-3xl">
        {heading}
      </h2>

      <ol className="relative mt-6 space-y-6">
        {steps.map((step, idx) => {
          const isLast = idx === steps.length - 1;
          return (
            <li key={`${step.dayLabel}-${idx}`} className="relative flex items-start gap-4 sm:gap-5">
              {/* Vertical amber/gold line linking stop circles */}
              {!isLast && (
                <span
                  aria-hidden="true"
                  className="absolute top-9 -bottom-6 left-[17px] w-[2px] bg-[#E59800]/65"
                />
              )}

              {/* Numbered circle marker */}
              <span
                aria-hidden="true"
                className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0E2A23] font-display text-sm font-extrabold text-[#FECE04] shadow-sm"
              >
                {idx + 1}
              </span>

              {/* Day label, route stops with arrows, and activity highlights */}
              <div className="min-w-0 flex-1 pt-0.5">
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#D97706]">
                  {step.dayLabel}
                </p>
                <h3 className="font-display mt-0.5 text-base font-extrabold leading-snug text-[#0E2A23] sm:text-lg">
                  {step.route}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#2D5E46]">
                  {step.highlights}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
