import React from 'react';
import type { RouteStop } from '@/data/tours';

/**
 * TourRouteTimeline — vertical numbered route timeline ("Your Route") rendered
 * cleanly on the page canvas with day stops, highlights, summaries, and overnight stays.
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

              {/* Day label, route stops with arrows, summary, highlights & overnight stay */}
              <div className="min-w-0 flex-1 pt-0.5">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#D97706]">
                    {step.dayLabel}
                  </p>
                  {step.stay && (
                    <span className="rounded-full border border-[#D4E8DA] bg-[#EFF8F1] px-2.5 py-0.5 text-[11px] font-bold text-[#0B7A35]">
                      {step.stay === 'Tour Ends'
                        ? 'Tour Ends'
                        : `Overnight: ${step.stay}`}
                    </span>
                  )}
                </div>

                <h3 className="font-display mt-1 text-base font-extrabold leading-snug text-[#0E2A23] sm:text-lg">
                  {step.route}
                </h3>

                <p className="mt-1 text-sm font-semibold text-[#0B7A35]">
                  {step.highlights}
                </p>

                {step.summary && (
                  <p className="mt-1 text-sm leading-relaxed text-[#2D5E46]">
                    {step.summary}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
