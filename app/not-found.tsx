import React from 'react';
import PageFrame from '@/components/layout/PageFrame';
import CtaButton from '@/components/ui/CtaButton';

export default function NotFound() {
  return (
    <PageFrame>
      <main className="mx-auto flex max-w-[900px] flex-col items-center justify-center px-6 py-24 text-center">
        <span className="rounded-full bg-[#EFF8F1] px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0B7A35]">
          404 · Page Not Found
        </span>
        <h1 className="font-display mt-4 text-4xl font-extrabold uppercase text-[#0E2A23] sm:text-6xl">
          OFF THE <span className="text-[#0B7A35]">ISLAND TRAIL</span>
        </h1>
        <p className="mt-4 max-w-md text-base text-[#2D5E46]">
          We couldn’t find that page. Head back to the homepage or browse our Sri Lanka
          tour packages.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <CtaButton href="/" tone="yellow">
            Back to Home
          </CtaButton>
          <CtaButton href="/tours" tone="green">
            Browse Tours
          </CtaButton>
        </div>
      </main>
    </PageFrame>
  );
}
