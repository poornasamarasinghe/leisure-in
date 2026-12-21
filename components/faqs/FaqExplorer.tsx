'use client';

import React, { useMemo, useState } from 'react';
import { FAQ_CATEGORIES, FAQ_ITEMS } from '@/data/faqs';

export default function FaqExplorer() {
  const [category, setCategory] = useState<(typeof FAQ_CATEGORIES)[number]>('All');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const visible = useMemo(() => {
    if (category === 'All') return FAQ_ITEMS;
    return FAQ_ITEMS.filter((item) => item.category === category);
  }, [category]);

  return (
    <section className="mx-auto max-w-[960px] px-5 py-10 sm:px-8">
      {/* Category Pills */}
      <div
        className="flex flex-wrap gap-2 border-b border-[#D4E8DA] pb-6"
        role="group"
        aria-label="Filter FAQ categories"
      >
        {FAQ_CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={active}
              onClick={() => setCategory(cat)}
              className={`rounded-full border px-4 py-2 text-xs font-extrabold uppercase tracking-wider transition-colors ${
                active
                  ? 'border-[#0B7A35] bg-[#0B7A35] text-white'
                  : 'border-[#D4E8DA] bg-white text-[#0B7A35] hover:border-[#0B7A35]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Accordion List (clean hairline dividers, no enclosing boxes) */}
      <div className="mt-4 divide-y divide-[#D4E8DA] border-b border-[#D4E8DA]">
        {visible.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div key={faq.id}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                className="flex w-full items-start justify-between gap-3 py-5 text-left transition-colors hover:text-[#0B7A35] sm:items-center sm:gap-4"
              >
                <div className="min-w-0">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#0B7A35]">
                    {faq.category}
                  </span>
                  <h2 className="font-display mt-1 text-base font-extrabold text-[#0E2A23] sm:text-lg">
                    {faq.question}
                  </h2>
                </div>
                <span className="shrink-0 rounded-full bg-[#FECE04] px-3 py-1 text-xs font-extrabold text-[#0E2A23]">
                  {isOpen ? '−' : '+'}
                </span>
              </button>
              {isOpen && (
                <div className="pb-5 text-sm leading-relaxed text-[#2D5E46] sm:text-base">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
