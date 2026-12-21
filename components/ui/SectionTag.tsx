import React from 'react';

type SectionTagProps = {
  label: string;
  tone?: 'light' | 'dark';
};

/**
 * SectionTag — understated luxury editorial eyebrow with warm champagne gold accents.
 */
export default function SectionTag({ label, tone = 'light' }: SectionTagProps) {
  const isDark = tone === 'dark';

  return (
    <div
      style={{
        willChange: 'transform',
        opacity: '0',
        transform: 'translateY(8px)',
      }}
      data-reveal-to="none"
      className={`inline-flex max-w-full items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.26em] ${
        isDark ? 'text-[#E5C158]' : 'text-[#8F6F22]'
      }`}
    >
      <span
        aria-hidden="true"
        className={`h-px w-6 shrink-0 ${isDark ? 'bg-[#E5C158]/60' : 'bg-[#D4AF37]/70'}`}
      />
      <span className="leading-snug">{label}</span>
      <span
        aria-hidden="true"
        className={`h-px w-6 shrink-0 ${isDark ? 'bg-[#E5C158]/60' : 'bg-[#D4AF37]/70'}`}
      />
    </div>
  );
}
