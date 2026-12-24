'use client';

import Image from 'next/image';
import React, { useEffect, useState } from 'react';

export function CertificateLightbox({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Travelife Health and Safety Certificate issued to Indika Karunadasa"
      onClick={onClose}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[#06130F]/85 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-[#D4AF37]/45 bg-[#FCFBF8] p-3 shadow-2xl sm:p-5"
      >
        <div className="mb-3 flex items-center justify-between gap-4 border-b border-[#E3DED3] pb-2.5">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8F6F22]">
              Verified Credential · 16-09-2022
            </p>
            <p className="font-display truncate text-lg font-semibold text-[#0B221C]">
              Travelife Health and Safety Certificate — Indika Karunadasa
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E3DED3] bg-white text-lg font-bold text-[#0B221C] transition-colors hover:border-[#D4AF37] hover:bg-[#0B221C] hover:text-[#E5C158]"
          >
            ×
          </button>
        </div>

        <div className="relative flex justify-center overflow-hidden rounded-xl bg-[#EFECE4]">
          <Image
            src="/cert-travelife-indika.webp"
            alt="Official Travelife Health and Safety Certificate issued to Indika Karunadasa on 16 September 2022 for completing Covid-19 Resilient Training"
            width={1264}
            height={867}
            quality={95}
            className="max-h-[75vh] w-auto object-contain"
          />
        </div>
      </div>
    </div>
  );
}

/**
 * VerifiedCertificateCard — showcases the authentic signed Travelife Health &
 * Safety Certificate awarded to Indika Karunadasa with a click-to-enlarge viewer.
 */
export default function VerifiedCertificateCard() {
  const [open, setOpen] = useState(false);

  return (
    <div className="mx-auto mt-10 max-w-[860px] border-t border-[#E3DED3] pt-9 text-left">
      <div className="grid items-center gap-6 sm:grid-cols-12 sm:gap-8">
        {/* Left: Authentic framed certificate thumbnail */}
        <div className="sm:col-span-5">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Inspect full Travelife Health and Safety Certificate"
            className="group relative block w-full cursor-pointer overflow-hidden rounded-xl border border-[#D4AF37]/45 bg-[#EFECE4] shadow-[0_14px_34px_-12px_rgba(11,34,28,0.22)] transition-transform duration-300 hover:-translate-y-0.5 hover:border-[#D4AF37]"
          >
            <div className="relative aspect-[1264/867] w-full">
              <Image
                src="/cert-travelife-indika.webp"
                alt="Travelife Health and Safety Certificate issued to Indika Karunadasa"
                fill
                sizes="(max-width: 640px) 92vw, 340px"
                quality={90}
                className="object-cover"
              />
            </div>
            <span className="pointer-events-none absolute right-2.5 bottom-2.5 rounded-full bg-[#061813]/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E5C158] opacity-90 shadow-sm transition-opacity group-hover:opacity-100">
              Tap to Enlarge
            </span>
          </button>
        </div>

        {/* Right: Concise verification summary */}
        <div className="space-y-2.5 text-center sm:col-span-7 sm:text-left">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8F6F22]">
            Verified Safety Credential
          </p>
          <h3 className="font-display text-2xl font-medium tracking-tight text-[#0B221C] sm:text-3xl">
            Travelife Health &amp; Safety Certificate
          </h3>
          <p className="text-sm leading-relaxed text-[#466357]">
            Awarded to <strong className="font-semibold text-[#0B221C]">Indika Karunadasa</strong>{' '}
            for completing Travelife’s sustainability &amp; health safety programme (
            <em>“Covid-19 Resilient Training”</em>), signed on 16 September 2022.
          </p>
          <div className="pt-1.5">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex cursor-pointer items-center gap-2 border-b border-[#0B221C]/30 pb-0.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B221C] transition-colors hover:border-[#D4AF37] hover:text-[#124C36]"
            >
              <span>Inspect Signed Certificate</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>

      <CertificateLightbox open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
