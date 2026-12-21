'use client';

import React, { useState } from 'react';
import type { ItineraryDay } from '@/data/tours';

export default function TourItineraryAccordion({ days }: { days: ItineraryDay[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#D4E8DA] border-y border-[#D4E8DA]">
      {days.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.day} className="transition-colors">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-start justify-between gap-3 py-4 text-left transition-colors hover:text-[#0B7A35] sm:items-center sm:gap-4 sm:py-5"
            >
              <div className="flex min-w-0 flex-1 flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-4">
                <span className="shrink-0 text-xs font-extrabold uppercase tracking-[0.14em] text-[#0B7A35] sm:w-16">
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
              <div className="pb-5 text-sm leading-relaxed text-[#2D5E46] sm:pl-20">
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
