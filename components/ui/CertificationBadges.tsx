'use client';

import Image from 'next/image';
import React, { useState } from 'react';
import { CertificateLightbox } from '@/components/ui/VerifiedCertificateCard';

interface CertificationItem {
  id: string;
  src: string;
  label: string;
  shortTitle: string;
  width: number;
  height: number;
  heightClass: string;
}

const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'sltda',
    src: '/cert-sltda.png',
    label: 'Sri Lanka Tourism Development Authority & So Sri Lanka',
    shortTitle: 'SLTDA Registered',
    width: 889,
    height: 321,
    heightClass: 'h-8 sm:h-10 w-auto',
  },
  {
    id: 'sustainable-sltda',
    src: '/cert-sustainable-sltda.png',
    label: 'Sustainable Tourism Sri Lanka — Sharing Caring (SLTDA)',
    shortTitle: 'Sustainable Tourism',
    width: 360,
    height: 360,
    heightClass: 'h-10 w-10 sm:h-12 sm:w-12',
  },
  {
    id: 'refreshingly-sl',
    src: '/cert-refreshingly-sl.png',
    label: 'Refreshingly Sri Lanka — Wonder of Asia',
    shortTitle: 'Wonder of Asia',
    width: 982,
    height: 567,
    heightClass: 'h-9 sm:h-11 w-auto',
  },
  {
    id: 'travelife',
    src: '/cert-travelife.png',
    label: 'Travelife Partner — Committed to Sustainability',
    shortTitle: 'Travelife Partner',
    width: 709,
    height: 276,
    heightClass: 'h-7 sm:h-9 w-auto',
  },
  {
    id: 'ecotourism',
    src: '/cert-ecotourism.png',
    label: 'Sri Lanka Eco Tourism Certified',
    shortTitle: 'Eco Tourism',
    width: 360,
    height: 360,
    heightClass: 'h-10 w-10 sm:h-12 sm:w-12',
  },
];

export default function CertificationBadges({
  eyebrow = 'Official Accreditations & Sustainability',
  showCaptions = false,
  children,
  className = '',
}: {
  eyebrow?: string;
  showCaptions?: boolean;
  children?: React.ReactNode;
  className?: string;
}) {
  const [certOpen, setCertOpen] = useState(false);

  return (
    <section
      aria-label="Official tourism certifications and partner credentials"
      className={`border-t border-[#E3DED3] bg-[#FCFBF8] py-8 sm:py-10 ${className}`.trim()}
    >
      <div className="mx-auto max-w-[1200px] px-5 text-center sm:px-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F6F22]">
          {eyebrow}
        </p>

        <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-7 gap-y-5 sm:gap-x-12 sm:gap-y-6">
          {CERTIFICATIONS.map((cert) => {
            const isTravelife = cert.id === 'travelife';
            return (
              <li
                key={cert.id}
                title={isTravelife ? `${cert.label} — Click to inspect certificate` : cert.label}
                className="flex flex-col items-center justify-center gap-2 transition-transform duration-300 hover:scale-105"
              >
                {isTravelife ? (
                  <button
                    type="button"
                    onClick={() => setCertOpen(true)}
                    aria-label="Inspect signed Travelife Health and Safety Certificate"
                    className="flex cursor-pointer flex-col items-center justify-center gap-2 bg-transparent"
                  >
                    <Image
                      src={cert.src}
                      alt={cert.label}
                      width={cert.width}
                      height={cert.height}
                      quality={95}
                      className={`${cert.heightClass} object-contain drop-shadow-[0_1px_2px_rgba(11,34,28,0.08)]`}
                    />
                    {showCaptions && (
                      <span className="text-[11px] font-medium tracking-wide text-[#124C36] underline decoration-[#D4AF37]/70 underline-offset-4">
                        {cert.shortTitle} · View
                      </span>
                    )}
                  </button>
                ) : (
                  <>
                    <Image
                      src={cert.src}
                      alt={cert.label}
                      width={cert.width}
                      height={cert.height}
                      quality={95}
                      className={`${cert.heightClass} object-contain drop-shadow-[0_1px_2px_rgba(11,34,28,0.08)]`}
                    />
                    {showCaptions && (
                      <span className="text-[11px] font-medium tracking-wide text-[#466357]">
                        {cert.shortTitle}
                      </span>
                    )}
                  </>
                )}
              </li>
            );
          })}
        </ul>

        {children}
      </div>

      <CertificateLightbox open={certOpen} onClose={() => setCertOpen(false)} />
    </section>
  );
}
