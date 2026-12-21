import Image from 'next/image';
import React from 'react';

const TRUST_ITEMS = [
  {
    badge: '5.0 Guest Rated',
    sub: 'Verified private round tours across Sri Lanka',
    iconSrc: '/guest 3.png',
  },
  {
    badge: 'Private Driver-Guides',
    sub: 'Licensed, English-speaking local hosts',
    iconSrc: '/driver5.png',
  },
  {
    badge: '24/7 WhatsApp Care',
    sub: 'Fast custom quotes & live on-trip support',
    iconSrc: '/whatsapp.png',
  },
];

export default function TrustStrip() {
  return (
    <div className="w-full border-b border-[#E3DED3] bg-[#FCFBF8]">
      <div className="mx-auto grid max-w-[1200px] divide-y divide-[#E3DED3] px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8">
        {TRUST_ITEMS.map((item) => (
          <div
            key={item.badge}
            className="flex items-center justify-start gap-3.5 py-3.5 text-left sm:gap-4 sm:px-6 sm:py-5 first:sm:pl-0 last:sm:pr-0"
          >
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#F3F1EB] p-1.5 ring-1 ring-[#D4AF37]/35 sm:h-11 sm:w-11">
              <Image
                src={item.iconSrc}
                alt=""
                width={32}
                height={32}
                className="h-full w-full object-contain"
              />
            </span>
            <div className="min-w-0">
              <span className="block font-display text-base font-semibold tracking-tight text-[#0B221C] sm:text-lg">
                {item.badge}
              </span>
              <span className="mt-0.5 hidden text-xs text-[#466357] sm:block">
                {item.sub}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
