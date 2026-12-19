import Link from 'next/link';
import { notFound } from 'next/navigation';
import React, { Suspense } from 'react';
import PageFrame from '@/components/layout/PageFrame';
import LetterReveal from '@/components/motion/LetterReveal';
import SectionTag from '@/components/ui/SectionTag';
import ImageSpace from '@/components/ui/ImageSpace';
import LogoLoadingScreen from '@/components/ui/LogoLoadingScreen';
import TourCard from '@/components/tours/TourCard';
import TourItineraryAccordion from '@/components/tours/TourItineraryAccordion';
import TourEnquiryBox from '@/components/tours/TourEnquiryBox';
import { getTourBySlug, TOUR_PACKAGES } from '@/data/tours';

export function generateStaticParams() {
  return TOUR_PACKAGES.map((tour) => ({ slug: tour.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tour = getTourBySlug(slug);
  if (!tour) return {};
  return {
    title: tour.title,
    description: tour.summary,
  };
}

export default function TourPackageDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<LogoLoadingScreen />}>
      <TourPackageDetailContent params={params} />
    </Suspense>
  );
}

async function TourPackageDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tour = getTourBySlug(slug);
  if (!tour) notFound();

  const similarTours = TOUR_PACKAGES.filter((item) => item.slug !== tour.slug).slice(0, 3);

  return (
    <PageFrame>
      <main>
        {/* Immersive Hero Space (modeled on Travel-Sample Tour Detail Hero) */}
        <section className="mx-auto max-w-[1200px] px-5 pt-8 sm:px-8">
          <div className="relative overflow-hidden rounded-[24px] bg-[#0E2A23] p-5 text-white shadow-xl sm:rounded-[28px] sm:p-12">
            <div className="pointer-events-none absolute inset-0 opacity-60">
              <ImageSpace
                src={tour.imageSrc}
                label={tour.imageLabel}
                priority
                sizes="(max-width: 1200px) 100vw, 1200px"
                ratio="16:9 · Package Hero Space"
                tone={tour.imageTone}
                legibilityFade
                badgePosition="top-right"
                className="h-full w-full"
              />
            </div>

            <div className="relative z-10 max-w-3xl space-y-4">
              <Link
                href="/tours"
                className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#FECE04] hover:underline"
              >
                ← All Tour Packages
              </Link>

              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-block rounded-full bg-[#FECE04] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#0E2A23]">
                  {tour.category}
                </span>
                {tour.customizable && (
                  <span className="inline-block rounded-full border border-white/30 bg-white/15 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-white backdrop-blur-sm">
                    100% Customizable
                  </span>
                )}
              </div>

              <h1 className="font-display text-3xl font-extrabold uppercase tracking-tight sm:text-5xl lg:text-6xl">
                <LetterReveal text={tour.title} variant="zoom" />
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-[#FFF8EB]/90 sm:text-lg">
                {tour.subtitle}
              </p>
            </div>
          </div>

          {/* At-a-glance facts bar (ScrollReveal pop-in cards) */}
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: 'Duration', value: tour.duration },
              { label: 'Region', value: tour.region },
              { label: 'Group Size', value: tour.groupSize },
              { label: 'Departure', value: tour.departure },
            ].map((fact) => (
              <div
                key={fact.label}
                style={{
                  willChange: 'transform',
                  opacity: '0.9',
                  transform: 'scale(0.92) rotate(-1deg)',
                }}
                data-reveal-to="rotate(0deg)"
                className="min-w-0 rounded-2xl border border-[#D4E8DA] bg-[#EFF8F1] p-4"
              >
                <span className="block text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#0B7A35]">
                  {fact.label}
                </span>
                <span className="font-display mt-1 block break-words text-sm font-extrabold text-[#0E2A23] sm:text-base">
                  {fact.value}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Main 2-column content + Sticky Enquiry Box */}
        <section className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="min-w-0 space-y-12 lg:col-span-8">
              {/* Overview + Destinations Covered */}
              <div className="space-y-4">
                <SectionTag label="The Journey" />
                <h2 className="font-display text-3xl font-extrabold uppercase text-[#0B7A35]">
                  Package Overview
                </h2>
                <p className="text-base leading-relaxed text-[#2D5E46]">{tour.summary}</p>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#0E2A23]">
                    Destinations:
                  </span>
                  {tour.destinations.map((dest) => (
                    <span
                      key={dest}
                      className="rounded-full border border-[#D4E8DA] bg-[#EFF8F1] px-3 py-1 text-xs font-bold text-[#0B7A35]"
                    >
                      {dest}
                    </span>
                  ))}
                </div>
              </div>

              {/* Photo Gallery */}
              <div className="space-y-4">
                <h2 className="font-display text-2xl font-extrabold uppercase text-[#0E2A23]">
                  Journey Highlights Gallery
                </h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  {tour.gallerySpaces.map((slot) => (
                    <div
                      key={slot.label}
                      className="lil-card-hover h-[210px] overflow-hidden rounded-[18px] border border-[#D4E8DA] shadow-sm sm:h-[190px]"
                    >
                      <ImageSpace
                        src={slot.src}
                        label={slot.label}
                        objectPosition={slot.objectPosition}
                        sizes="(max-width: 640px) 100vw, 380px"
                        ratio={slot.ratio}
                        tone={slot.tone}
                        className="h-full w-full"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Highlights + Route Map Space */}
              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-[22px] border border-[#D4E8DA] bg-[#EFF8F1] p-6">
                  <h2 className="font-display text-xl font-extrabold uppercase text-[#0B7A35]">
                    Highlights
                  </h2>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#0E2A23]">
                    {tour.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5">
                        <span className="mt-1 text-xs text-[#0B7A35]">◆</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col justify-between rounded-[22px] bg-[#0E2A23] p-6 text-white shadow-sm">
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#FECE04]">
                      Private Route Trail
                    </span>
                    <h2 className="font-display mt-1 text-xl font-extrabold uppercase">
                      Stops Along This Journey
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-[#FFF8EB]/80">
                      {tour.region}
                    </p>
                  </div>

                  <ol className="mt-4 flex flex-wrap gap-2">
                    {tour.destinations.map((dest, idx) => (
                      <li
                        key={dest}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-bold text-[#FFF8EB]"
                      >
                        <span className="text-[10px] font-extrabold text-[#FECE04]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>{dest}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              {/* Day-by-Day Itinerary */}
              <div className="space-y-4">
                <SectionTag label="Day-by-Day Plan" />
                <h2 className="font-display text-3xl font-extrabold uppercase text-[#0B7A35]">
                  Itinerary
                </h2>
                <TourItineraryAccordion days={tour.itinerary} />
              </div>

              {/* Travel Notes (when provided, e.g., 9-Day PDF Programme) */}
              {tour.travelNotes && tour.travelNotes.length > 0 && (
                <div className="rounded-[22px] border border-[#FECE04]/60 bg-[#FFF8EB] p-6">
                  <h2 className="font-display text-lg font-extrabold uppercase text-[#0E2A23]">
                    Travel Notes
                  </h2>
                  <ul className="mt-3 space-y-2 text-sm text-[#3E3328]">
                    {tour.travelNotes.map((note) => (
                      <li key={note} className="flex items-start gap-2.5">
                        <span className="mt-1 text-xs font-extrabold text-[#0B7A35]">•</span>
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Included / Not Included */}
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-[22px] border border-[#D4E8DA] bg-white p-6 shadow-sm">
                  <h3 className="font-display text-lg font-extrabold uppercase text-[#0B7A35]">
                    What’s Included
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#2D5E46]">
                    {tour.includes.map((inc) => (
                      <li key={inc} className="flex items-start gap-2">
                        <span className="font-bold text-[#0B7A35]">✓</span>
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-[22px] border border-[#D4E8DA] bg-white p-6 shadow-sm">
                  <h3 className="font-display text-lg font-extrabold uppercase text-[#D0141B]">
                    Not Included
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#2D5E46]">
                    {tour.excludes.map((exc) => (
                      <li key={exc} className="flex items-start gap-2">
                        <span className="font-bold text-[#D0141B]">×</span>
                        <span>{exc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Sticky Enquiry Sidebar */}
            <div className="min-w-0 lg:col-span-4">
              <TourEnquiryBox tourTitle={tour.title} priceFrom={tour.priceFrom} />
            </div>
          </div>
        </section>

        {/* Similar Packages */}
        <section className="mx-auto max-w-[1200px] border-t border-[#D4E8DA] px-5 py-12 sm:px-8">
          <h2 className="font-display text-3xl font-extrabold uppercase text-[#0B7A35]">
            Similar Sri Lanka Packages
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {similarTours.map((item) => (
              <TourCard key={item.slug} tour={item} />
            ))}
          </div>
        </section>
      </main>
    </PageFrame>
  );
}
