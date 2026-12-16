import type { Metadata } from 'next';
import React from 'react';
import PageFrame from '@/components/layout/PageFrame';
import PageHeader from '@/components/ui/PageHeader';
import ToursExplorer from '@/components/tours/ToursExplorer';
import CtaButton from '@/components/ui/CtaButton';

export const metadata: Metadata = {
  title: 'Tours & Packages',
  description:
    'Browse sample private Sri Lanka tour packages: cultural round tours, wildlife safaris, tea country rail trips, coastal retreats, and day tours.',
};

export default function ToursPage() {
  return (
    <PageFrame>
      <main>
        <PageHeader
          eyebrow="All Tour Packages"
          title="CURATED SRI LANKA"
          accentWord="PACKAGES"
          subtitle="Sample tours page copy: Every package below is a starting blueprint—complete with private driver-guide, flexible pace, and curated Sri Lanka itineraries."
          imageSrc="/prelanding.webp"
          imageLabel="Tours Hero · Scenic Sri Lanka Route"
          imageTone="emerald"
        />

        <ToursExplorer />

        {/* Custom package banner */}
        <section className="mx-auto max-w-[1200px] px-5 pt-6 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-[24px] bg-[#0E2A23] p-8 text-white sm:flex-row sm:items-center sm:p-10">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#FECE04]">
                Custom Itineraries
              </p>
              <h2 className="font-display mt-2 text-2xl font-extrabold uppercase sm:text-3xl">
                Want to combine destinations or adjust days?
              </h2>
              <p className="mt-1.5 text-sm text-[#FFF8EB]/80">
                Sample text: Tell us your arrival dates and travel style—our team will
                build a personalised Sri Lanka route.
              </p>
            </div>
            <CtaButton href="/contact" tone="yellow">
              Plan My Trip
            </CtaButton>
          </div>
        </section>
      </main>
    </PageFrame>
  );
}
