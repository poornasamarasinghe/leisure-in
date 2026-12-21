import type { Metadata } from 'next';
import React from 'react';
import PageFrame from '@/components/layout/PageFrame';
import DestinationShowcase from '@/components/destinations/DestinationShowcase';
import LetterReveal from '@/components/motion/LetterReveal';
import ImageSpace from '@/components/ui/ImageSpace';
import CtaButton from '@/components/ui/CtaButton';

export const metadata: Metadata = {
  title: 'Sri Lanka Destinations',
  description:
    'Explore Sri Lanka destinations with Leisure In Lanka Tours: Sigiriya, Kandy, Nuwara Eliya, Ella, Yala, Galle Fort, Anuradhapura, Mirissa, and more.',
};

export default function DestinationsPage() {
  return (
    <PageFrame>
      <main>
        {/* Redesigned Editorial Hero Section — Full-bleed Jungle Emerald Canvas */}
        <section
          className="relative overflow-hidden text-[#FFF8EB]"
          style={{
            background:
              'linear-gradient(140deg, #0E2A23 0%, #094524 60%, #0B7A35 100%)',
          }}
        >
          {/* Ambient sun & emerald glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -right-20 h-80 w-80 rounded-full opacity-20 blur-3xl"
            style={{ background: '#FECE04' }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full opacity-15 blur-3xl"
            style={{ background: '#85D200' }}
          />

          <div className="relative z-10 mx-auto max-w-[1200px] px-5 pt-12 pb-14 sm:px-8 sm:pt-16 sm:pb-20">
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Narrative Column */}
              <div className="min-w-0 lg:col-span-6">
                <p className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#FECE04]">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#FECE04]" />
                  <span>Island Atlas · 14 Curated Stops</span>
                </p>

                <h1 className="font-display mt-4 text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl lg:text-6xl">
                  <LetterReveal text="DISCOVER" variant="zoom" />{' '}
                  <span className="block text-[#FECE04]">
                    <LetterReveal text="SRI LANKA" variant="zoom" />
                  </span>
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#FFF8EB]/90 sm:text-lg">
                  From 2,000-year-old ancient kingdoms and misty tea-country rail lines to
                  dawn leopard tracks and golden southern fort bays—tap any destination
                  below for insider stories and travel seasons.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <CtaButton href="#island-destinations" tone="yellow">
                    Explore Destinations
                  </CtaButton>
                  <CtaButton href="/tours" tone="outline">
                    View Tour Packages
                  </CtaButton>
                </div>
              </div>

              {/* Right Asymmetric Photo Triptych */}
              <div className="grid grid-cols-12 gap-3.5 sm:gap-4 lg:col-span-6">
                <div className="col-span-7 space-y-3.5 sm:space-y-4">
                  <div className="relative h-[220px] overflow-hidden rounded-2xl shadow-xl sm:h-[260px]">
                    <ImageSpace
                      src="/pidurangala.webp"
                      label="Sigiriya Rock Panorama"
                      priority
                      sizes="(max-width: 1024px) 55vw, 340px"
                      ratio="4:3"
                      tone="emerald"
                      legibilityFade
                      className="h-full w-full"
                    />
                    <span className="pointer-events-none absolute bottom-3 left-3.5 z-20 font-display text-sm font-extrabold uppercase tracking-wide text-white">
                      Sigiriya · Cultural Triangle
                    </span>
                  </div>
                  <div className="relative h-[135px] overflow-hidden rounded-2xl shadow-lg sm:h-[150px]">
                    <ImageSpace
                      src="/elephants-herd.webp"
                      label="Wild Elephants Gathering"
                      objectPosition="center 35%"
                      sizes="(max-width: 1024px) 55vw, 340px"
                      ratio="16:9"
                      tone="sun"
                      legibilityFade
                      className="h-full w-full"
                    />
                    <span className="pointer-events-none absolute bottom-3 left-3.5 z-20 font-display text-sm font-extrabold uppercase tracking-wide text-white">
                      Minneriya &amp; Yala Safaris
                    </span>
                  </div>
                </div>

                <div className="col-span-5 space-y-3.5 pt-6 sm:space-y-4 sm:pt-8">
                  <div className="relative h-[145px] overflow-hidden rounded-2xl shadow-lg sm:h-[165px]">
                    <ImageSpace
                      src="/nuwaraeliya.webp"
                      label="Nuwara Eliya Tea Hills"
                      priority
                      sizes="(max-width: 1024px) 40vw, 240px"
                      ratio="4:3"
                      tone="forest"
                      legibilityFade
                      className="h-full w-full"
                    />
                    <span className="pointer-events-none absolute bottom-3 left-3 z-20 font-display text-xs font-extrabold uppercase tracking-wide text-white sm:text-sm">
                      Tea Highlands
                    </span>
                  </div>
                  <div className="relative h-[210px] overflow-hidden rounded-2xl shadow-xl sm:h-[245px]">
                    <ImageSpace
                      src="/men.webp"
                      label="Southern Coast & Galle"
                      objectPosition="58% 55%"
                      sizes="(max-width: 1024px) 40vw, 240px"
                      ratio="3:4"
                      tone="ocean"
                      legibilityFade
                      className="h-full w-full"
                    />
                    <span className="pointer-events-none absolute bottom-3 left-3 z-20 font-display text-xs font-extrabold uppercase tracking-wide text-white sm:text-sm">
                      Galle &amp; Coast
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="island-destinations"
          className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8 sm:py-16"
        >
          <DestinationShowcase showFilters />
        </section>

        {/* Tailor-Made Destinations CTA */}
        <section className="border-t border-[#D4E8DA] bg-[#EFF8F1]/60 py-14">
          <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0B7A35]">
                Tailor-Made Sri Lanka Routes
              </p>
              <h2 className="font-display mt-2 text-2xl font-extrabold uppercase text-[#0E2A23] sm:text-3xl">
                Want to combine several of these places?
              </h2>
              <p className="mt-1.5 text-sm text-[#2D5E46]">
                Choose our 5-day, 7-day, or 10–14 day package—or customize every stop around your dates.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <CtaButton href="/tours" tone="green">
                View Packages
              </CtaButton>
              <CtaButton href="/contact" tone="yellow">
                Plan My Trip
              </CtaButton>
            </div>
          </div>
        </section>
      </main>
    </PageFrame>
  );
}
