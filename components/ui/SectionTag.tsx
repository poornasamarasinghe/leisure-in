import React from 'react';

type SectionTagProps = {
  label: string;
  tone?: 'light' | 'dark';
};

/**
 * SectionTag — angled parchment-style pill tag with diamond motif,
 * baked at opacity: 0 / rotated so ScrollReveal pops it in on scroll.
 */
export default function SectionTag({ label, tone = 'light' }: SectionTagProps) {
  const isDark = tone === 'dark';

  return (
    <div
      style={{
        willChange: 'transform',
        opacity: '0',
        transform: 'translateY(8px) scale(0.7) rotate(-6deg)',
      }}
      className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] shadow-sm"
      data-reveal-to="rotate(0deg)"
    >
      <span
        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 ${
          isDark
            ? 'border-white/20 bg-white/10 text-[#FECE04]'
            : 'border-[#0B7A35]/20 bg-[#EFF8F1] text-[#0B7A35]'
        }`}
      >
        <svg
          aria-hidden="true"
          width="11"
          height="11"
          viewBox="0 0 16 16"
          fill={isDark ? '#FECE04' : '#0369C4'}
        >
          <path d="M8 1 15 8 8 15 1 8 Z" />
        </svg>
        <span>{label}</span>
      </span>
    </div>
  );
}
