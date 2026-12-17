'use client';

import React, { useState } from 'react';

type PromiseSignpostProps = {
  title: string;
  summary: string;
  detail: string;
  accent: string;
  index: number;
};

/**
 * PromiseSignpost — expandable wooden signpost card modeled on Travel-Sample's
 * PromiseSignpost.tsx: click to reveal detailed promise copy.
 */
export default function PromiseSignpost({
  title,
  summary,
  detail,
  accent,
  index,
}: PromiseSignpostProps) {
  const [open, setOpen] = useState(false);

  return (
    <button
      type="button"
      aria-expanded={open}
      onClick={() => setOpen((v) => !v)}
      className="lil-card-hover group w-full rounded-[22px] border border-[#D4E8DA] bg-[#FFF8EB] p-5 text-left shadow-sm transition-colors hover:border-[#0B7A35]"
      style={{
        willChange: 'transform',
        opacity: '0',
        transform: `translateY(28px) rotate(${index % 2 === 0 ? '-1.5deg' : '1.5deg'})`,
      }}
      data-reveal-to="rotate(0deg)"
    >
      <div className="flex items-start gap-3 sm:gap-4">
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#704623]/25 bg-white text-sm font-extrabold shadow-inner sm:h-12 sm:w-12 sm:text-base"
          style={{ color: accent }}
        >
          {String(index + 1).padStart(2, '0')}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
            <h3 className="font-display text-lg font-extrabold text-[#0E2A23] sm:text-xl">
              {title}
            </h3>
            <span className="shrink-0 rounded-full bg-[#0B7A35]/10 px-2.5 py-1 text-xs font-extrabold text-[#0B7A35]">
              {open ? 'Close −' : 'Explore +'}
            </span>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-[#3E3328]">{summary}</p>
          {open && (
            <p className="mt-3 rounded-xl border border-[#704623]/15 bg-white/80 p-3.5 text-sm leading-relaxed text-[#2D5E46]">
              {detail}
            </p>
          )}
        </div>
      </div>
    </button>
  );
}
