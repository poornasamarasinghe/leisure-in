import React from 'react';
import Link from 'next/link';
import Section01InteractiveHero from './Section01InteractiveHero';
import PromiseSignpost from './PromiseSignpost';
import OpenAirFlightRoute from './OpenAirFlightRoute';
import ReviewsSection from './ReviewsSection';
import HangingPhotoGallery from './HangingPhotoGallery';
import Ticker from '@/components/motion/Ticker';
import LetterReveal from '@/components/motion/LetterReveal';
import SectionTag from '@/components/ui/SectionTag';
import ImageSpace, { ImageSpaceTone } from '@/components/ui/ImageSpace';
import CtaButton from '@/components/ui/CtaButton';
import DestinationShowcase from '@/components/destinations/DestinationShowcase';
import PackageRouteMap from '@/components/home/PackageRouteMap';
import TourCard from '@/components/tours/TourCard';
import CertificationBadges from '@/components/ui/CertificationBadges';
import { TripAdvisorIcon } from '@/components/ui/SocialIcons';
import { TOUR_PACKAGES } from '@/data/tours';

const TRAVEL_STYLES: { title: string; image: string; objectPosition?: string; tone: ImageSpaceTone; slotLabel: string }[] = [
  { title: 'Culture', image: '/dambulla.webp', tone: 'earth', slotLabel: 'Style 01 · Ancient Kingdoms' },
  { title: 'Wildlife', image: '/yala6.webp', objectPosition: 'center 62%', tone: 'sun', slotLabel: 'Style 02 · Safari Special' },
  { title: 'Tea Country', image: '/anton-lecock-TPtaNsBOW9Q-unsplash.webp', objectPosition: 'center 65%', tone: 'forest', slotLabel: 'Style 03 · Tea Highlands' },
  { title: 'Coast & Beach', image: '/unawatuna.webp', tone: 'ocean', slotLabel: 'Style 04 · Southern Coast & Galle' },
  { title: 'Adventure', image: '/rafting.webp', tone: 'emerald', slotLabel: 'Style 05 · Outdoors & Trails' },
  { title: 'Honeymoon', image: '/bentota1.webp', tone: 'mist', slotLabel: 'Style 06 · Honeymoon Paradise' },
];

const PROMISES = [
  {
    title: 'Private Car & Licensed Driver-Guide',
    summary: 'Travel at your own pace with a local Sri Lankan host who knows every scenic shortcut.',
    detail:
      'No crowded bus timetables—pause for photos, fresh king coconut stops, or hidden viewpoints whenever you wish.',
    accent: '#0B7A35',
  },
  {
    title: 'Tailor-Made Around Your Dates',
    summary: 'Adjust hotel tiers, travel tempo, and regional stops before or during your trip.',
    detail:
      'Travelling with kids, seniors, or on honeymoon? We balance driving hours with unhurried stays.',
    accent: '#0369C4',
  },
  {
    title: '24/7 WhatsApp Local Support',
    summary: 'Direct message access to our Colombo planning team from airport pickup to departure.',
    detail:
      'Instant help with train seats, restaurant recommendations, or spontaneous itinerary tweaks.',
    accent: '#D0141B',
  },
];

export default function HomeContent() {
  const featuredTours = TOUR_PACKAGES.slice(0, 3);
  const customTour = TOUR_PACKAGES.find((t) => t.daysCount === 0);

  return (
    <main>
      {/* 01 — Compact 4-Act 3D Hero + Anchored Trust Highlights */}
      <Section01InteractiveHero />

      {/* 03 — Travel Styles Marquee Ticker */}
      <section className="bg-[#FCFBF8] py-10 sm:py-12">
        <div className="mx-auto max-w-[1200px] px-6 text-center sm:px-10">
          <SectionTag label="Curated Experiences" />
          <h2 className="font-display mt-4 text-4xl font-medium tracking-tight text-[#0B221C] sm:text-5xl lg:text-6xl">
            <LetterReveal text="Experiences" />{' '}
            <span className="italic text-[#124C36]">
              <LetterReveal text="crafted" />
            </span>{' '}
            <LetterReveal text="around you" />
          </h2>
          <p
            className="mx-auto mt-3 max-w-xl text-sm text-[#466357] sm:text-base"
            style={{ willChange: 'transform', opacity: '0', transform: 'translateY(20px)' }}
          >
            Browse Sri Lanka by mood—ancient heritage, misty highlands, wildlife parks,
            or calm southern beaches.
          </p>
        </div>

        <div className="mt-7">
          <Ticker
            velocity={55}
            phoneVelocity={38}
            hoverModifier={45}
            className="overflow-x-clip py-4"
            ulStyle={{
              display: 'flex',
              listStyle: 'none',
              padding: 0,
              margin: 0,
              gap: '20px',
              alignItems: 'flex-start',
            }}
          >
            {TRAVEL_STYLES.map((style) => (
              <li key={style.title} className="shrink-0">
                <Link
                  href="/tours"
                  className="lil-card-hover relative block h-[340px] w-[250px] overflow-hidden rounded-[20px] border border-[#E3DED3] shadow-sm no-underline sm:h-[370px] sm:w-[275px]"
                >
                  <ImageSpace
                    src={style.image}
                    label={style.slotLabel}
                    objectPosition={style.objectPosition}
                    loading="eager"
                    sizes="280px"
                    ratio="3:4 · Category Card"
                    tone={style.tone}
                    legibilityFade
                    badgePosition="top-right"
                    className="h-full w-full"
                  />
                  <div className="absolute inset-x-0 bottom-0 z-20 flex items-end justify-between p-5">
                    <h3 className="font-display text-2xl font-medium italic tracking-wide text-white">
                      {style.title}
                    </h3>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/40 bg-white/10 text-xs text-white backdrop-blur-sm transition-colors hover:border-[#E5C158] hover:text-[#E5C158]">
                      →
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </Ticker>
        </div>
      </section>

      {/* 04 — Interactive Promise Signposts */}
      <section className="bg-[#F3F1EB] py-10 sm:py-12">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-6 lg:grid-cols-12 sm:px-10">
          <div className="min-w-0 lg:col-span-5">
            <SectionTag label="Why Leisure In Lanka" />
            <h2 className="font-display mt-4 text-4xl font-medium tracking-tight text-[#0B221C] sm:text-5xl">
              <LetterReveal text="Quiet care at" />{' '}
              <span className="italic text-[#124C36]">
                <LetterReveal text="every mile." />
              </span>
            </h2>
            <p
              className="mt-4 text-sm leading-relaxed text-[#466357] sm:text-base"
              style={{ willChange: 'transform', opacity: '0', transform: 'translateY(20px)' }}
            >
              Tap each milestone below to see how our private driver-guides and
              concierge team care for every detail of your island stay.
            </p>
            <div className="mt-6 h-[220px] overflow-hidden rounded-[22px] border border-[#E3DED3] shadow-sm">
              <ImageSpace
                src="/safari-guests-jeep.webp"
                label="Feature Photo · Driver-Guide & Guests"
                objectPosition="center 35%"
                sizes="(max-width: 1024px) 100vw, 480px"
                ratio="16:9 · Team Moment"
                tone="emerald"
                className="h-full w-full"
              />
            </div>
          </div>

          <div className="min-w-0 space-y-4 lg:col-span-7">
            {PROMISES.map((item, idx) => (
              <PromiseSignpost
                key={item.title}
                index={idx}
                title={item.title}
                summary={item.summary}
                detail={item.detail}
                accent={item.accent}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 05 — Popular Tour Packages */}
      <section className="mx-auto max-w-[1200px] px-5 py-10 sm:px-8 sm:py-12">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionTag label="Featured Journeys" />
            <h2 className="font-display mt-4 text-4xl font-medium tracking-tight text-[#0B221C] sm:text-5xl lg:text-6xl">
              <LetterReveal text="Signature Sri Lanka" />{' '}
              <span className="italic text-[#124C36]">
                <LetterReveal text="Tours" />
              </span>
            </h2>
            <p className="mt-2.5 text-sm text-[#466357] sm:text-base">
              5-Day, 7-Day, and 10–14 Day private itineraries, plus a 100% Customizable Private Tour option.
            </p>
          </div>
          <CtaButton href="/tours" tone="yellow">
            View Packages &amp; Customizer
          </CtaButton>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
          {featuredTours.map((tour) => (
            <TourCard key={tour.slug} tour={tour} compact />
          ))}
        </div>

        {/* Customizing Option Editorial Strip */}
        {customTour && (
          <div className="mt-9 flex flex-col items-start justify-between gap-6 border-t border-[#E3DED3] pt-7 lg:flex-row lg:items-center">
            <div className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F6F22]">
                Bespoke Designing · Flexible Dates
              </p>
              <h3 className="font-display text-3xl font-medium text-[#0B221C] sm:text-4xl">
                {customTour.title}
              </h3>
              <p className="max-w-2xl text-sm leading-relaxed text-[#466357]">
                {customTour.summary}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <CtaButton href={`/tours/${customTour.slug}`} tone="green">
                Explore Custom Option
              </CtaButton>
              <CtaButton href="/contact" tone="yellow">
                Customize My Trip
              </CtaButton>
            </div>
          </div>
        )}
      </section>

      {/* 05B — Compact Animated Tour Package Route Map */}
      <PackageRouteMap />

      {/* 06 — Plan Your Journey Route */}
      <section className="bg-[#F3F1EB] py-10 sm:py-12">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-6 lg:grid-cols-12 sm:px-10">
          <div className="min-w-0 lg:col-span-6">
            <OpenAirFlightRoute />
          </div>

          <div className="relative min-w-0 space-y-5 lg:col-span-6">
            <SectionTag label="How It Works" />
            <h2 className="font-display text-4xl font-medium tracking-tight text-[#0B221C] sm:text-5xl">
              <LetterReveal text="From quiet idea to" />{' '}
              <span className="italic text-[#124C36]">
                <LetterReveal text="island road" />
              </span>
            </h2>
            <p className="text-sm leading-relaxed text-[#466357] sm:text-base">
              Share your arrival dates, preferred pace, and favourite stops. We map a
              seamless route and prepare a tailored private itinerary within 24 hours.
            </p>

            <div className="grid gap-6 pt-3 sm:grid-cols-3">
              {[
                { step: '01', title: 'Share Your Dates', desc: 'Pick a package or custom stops' },
                { step: '02', title: 'Refine Together', desc: 'Adjust stays & travel tempo' },
                { step: '03', title: 'Arrive Carefree', desc: 'Meet your guide at Colombo Airport' },
              ].map((s) => (
                <div
                  key={s.step}
                  className="border-t border-[#D4AF37]/45 pt-4"
                >
                  <span className="font-display text-xl italic text-[#8F6F22]">
                    {s.step}
                  </span>
                  <h3 className="font-display mt-1 text-lg font-semibold text-[#0B221C]">
                    {s.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#466357]">{s.desc}</p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <CtaButton href="/contact" tone="green">
                Request Custom Quote
              </CtaButton>
            </div>
          </div>
        </div>
      </section>

      {/* 07 — Top Sri Lanka Destinations with Interactive Detail Popup */}
      <section id="destinations" className="mx-auto max-w-[1200px] px-5 py-10 sm:px-8 sm:py-12">
        <div className="mb-7 text-center">
          <SectionTag label="Top Destinations" />
          <h2 className="font-display mt-4 text-4xl font-medium tracking-tight text-[#0B221C] sm:text-5xl lg:text-6xl">
            <LetterReveal text="Places we love" />{' '}
            <span className="italic text-[#124C36]">
              <LetterReveal text="to show you" />
            </span>
          </h2>
          <p className="mx-auto mt-2.5 max-w-xl text-sm text-[#466357] sm:text-base">
            Select any Sri Lanka destination below to read local insights, highlights, and best times to visit.
          </p>
        </div>

        <DestinationShowcase initialLimit={6} />
      </section>

      {/* 08 — Traveller Stories QuoteDeck */}
      <section className="overflow-x-clip bg-[#F3F1EB] py-10 sm:py-12">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-10">
          <div className="mb-7 text-center">
            <SectionTag label="Guest Reflections" />
            <h2 className="font-display mt-4 text-4xl font-medium tracking-tight text-[#0B221C] sm:text-5xl">
              <LetterReveal text="Kind words from" />{' '}
              <span className="italic text-[#124C36]">
                <LetterReveal text="the road" />
              </span>
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-sm text-[#466357]">
              Drag the top card left or right, or use the buttons to flip through guest stories.
            </p>
            <div className="mt-4 flex justify-center">
              <a
                href="https://www.tripadvisor.co.uk/Attraction_Review-g293962-d18979948-Reviews-Leisure_in_Lanka_Tours-Colombo_Western_Province.html"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-white/80 px-4 py-1.5 text-xs font-semibold text-[#0B221C] shadow-xs transition-all hover:border-[#124C36] hover:bg-[#0B221C] hover:text-[#E5C158] no-underline"
              >
                <TripAdvisorIcon className="h-4 w-4 text-[#124C36] transition-colors group-hover:text-[#E5C158]" />
                <span>Read Verified Reviews on TripAdvisor →</span>
              </a>
            </div>
          </div>
          <ReviewsSection />
        </div>
      </section>

      {/* 09 — Hanging Photo Gallery */}
      <HangingPhotoGallery />

      {/* 09B — Official Tourism & Sustainability Accreditations */}
      <CertificationBadges />

      {/* 10 — Closing CTA Banner */}
      <section className="mx-auto max-w-[1200px] px-6 pt-10 pb-4 sm:px-10">
        <div className="relative overflow-hidden rounded-[28px] border border-[#D4AF37]/25 bg-[#071A15] p-8 text-[#F8F4EA] shadow-xl sm:p-14">
          <div className="pointer-events-none absolute inset-0 opacity-30">
            <ImageSpace
              src="/bentota2.webp"
              label="Closing Banner · Sri Lanka Coastal Sunset"
              sizes="(max-width: 1200px) 100vw, 1200px"
              ratio="21:9 · Panoramic Backdrop"
              tone="emerald"
              badgePosition="top-right"
              className="h-full w-full"
            />
          </div>
          <div className="relative z-10 max-w-2xl space-y-5">
            <SectionTag label="Private Concierge" tone="dark" />
            <h2 className="font-display text-4xl font-medium tracking-tight sm:text-5xl lg:text-6xl">
              Ready to experience{' '}
              <span className="italic text-[#E5C158]">our Sri Lanka?</span>
            </h2>
            <p className="text-sm leading-relaxed text-[#F8F4EA]/85 sm:text-base">
              Browse our curated tour packages, explore the Sri Lanka travel gallery, or
              message our local planners directly for a bespoke itinerary.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <CtaButton href="/contact" tone="yellow">
                Plan My Trip
              </CtaButton>
              <CtaButton href="/gallery" tone="outline">
                Open Travel Gallery
              </CtaButton>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
