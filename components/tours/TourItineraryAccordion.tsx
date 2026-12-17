'use client';

import React, { useState } from 'react';
import type { ItineraryDay } from '@/data/tours';

export default function TourItineraryAccordion({ days }: { days: ItineraryDay[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {days.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.day}
            className="overflow-hidden rounded-[18px] border border-[#D4E8DA] bg-white transition-colors"
          >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-start justify-between gap-3 p-4 text-left hover:bg-[#EFF8F1]/60 sm:items-center sm:gap-4 sm:p-5"
              >
                <div className="flex min-w-0 flex-1 flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-3.5">
                  <span className="shrink-0 rounded-full bg-[#0B7A35] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white">
                    {item.day}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-extrabold text-[#0E2A23] sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#2D5E46]">{item.route}</p>
                  </div>
                </div>
                <span className="shrink-0 rounded-full bg-[#EFF8F1] px-3 py-1 text-xs font-extrabold text-[#0B7A35]">
                  {isOpen ? 'Hide −' : 'Read +'}
                </span>
              </button>
            {isOpen && (
              <div className="border-t border-[#D4E8DA] bg-[#EFF8F1]/50 px-5 py-4 text-sm leading-relaxed text-[#2D5E46]">
                <p>{item.summary}</p>
                <p className="mt-2 text-xs font-bold text-[#0E2A23]">
                  Overnight stay: <span className="text-[#0B7A35]">{item.stay}</span>
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
