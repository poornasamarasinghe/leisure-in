import React from 'react';
import Link from 'next/link';
import Section01InteractiveHero from './Section01InteractiveHero';
import PromiseSignpost from './PromiseSignpost';
import OpenAirFlightRoute from './OpenAirFlightRoute';
import QuoteDeck from './QuoteDeck';
import HangingPhotoGallery from './HangingPhotoGallery';
import Ticker from '@/components/motion/Ticker';
import LetterReveal from '@/components/motion/LetterReveal';
import SectionTag from '@/components/ui/SectionTag';
import ImageSpace, { ImageSpaceTone } from '@/components/ui/ImageSpace';
import CtaButton from '@/components/ui/CtaButton';
import TourCard from '@/components/tours/TourCard';
import { TOUR_PACKAGES } from '@/data/tours';

const TRAVEL_STYLES: { title: string; image: string; objectPosition?: string; tone: ImageSpaceTone; slotLabel: string }[] = [
  { title: 'Culture', image: '/dambulla.webp', tone: 'earth', slotLabel: 'Style 01 · Heritage Temples' },
  { title: 'Wildlife', image: '/yala6.webp', objectPosition: 'center 62%', tone: 'sun', slotLabel: 'Style 02 · Safari Elephants' },
  { title: 'Tea Country', image: '/anton-lecock-TPtaNsBOW9Q-unsplash.webp', objectPosition: 'center 65%', tone: 'forest', slotLabel: 'Style 03 · Ella Highlands' },
  { title: 'Beach & Coast', image: '/unawatuna.webp', tone: 'ocean', slotLabel: 'Style 04 · Southern Bays' },
  { title: 'Honeymoon', image: '/bentota1.webp', tone: 'emerald', slotLabel: 'Style 05 · Romantic Villas' },
  { title: 'Day Tours', image: '/colombocity.webp', tone: 'mist', slotLabel: 'Style 06 · Guided Day Trips' },
];

const PROMISES = [
  {
    title: 'Private Car & Licensed Driver-Guide',
    summary: 'Travel at your own pace with a local Sri Lankan host who knows every scenic shortcut.',
    detail:
      'Sample detail: No crowded bus timetables—pause for photos, fresh king coconut stops, or hidden viewpoints whenever you wish.',
    accent: '#0B7A35',
  },
  {
    title: 'Tailor-Made Around Your Dates',
    summary: 'Adjust hotel tiers, travel tempo, and regional stops before or during your trip.',
    detail:
      'Sample detail: Travelling with kids, seniors, or on honeymoon? We balance driving hours with unhurried stays.',
    accent: '#0369C4',
  },
  {
    title: '24/7 WhatsApp Local Support',
    summary: 'Direct message access to our Colombo planning team from airport pickup to departure.',
    detail:
      'Sample detail: Instant help with train seats, restaurant recommendations, or spontaneous itinerary tweaks.',
    accent: '#D0141B',
  },
];

const DESTINATIONS: { name: string; tag: string; image: string; objectPosition?: string; tone: ImageSpaceTone; span?: string }[] = [
  { name: 'Sigiriya & Anuradhapura', tag: 'Lion Rock, Ancient Stupas & Polonnaruwa', image: '/ancient.webp', tone: 'emerald', span: 'md:col-span-2' },
  { name: 'Kandy & Dambulla', tag: 'Sacred Tooth Temple & Cave Murals', image: '/kandy2.webp', tone: 'earth' },
  { name: 'Nuwara Eliya & Ella', tag: 'Tea Estates, Nanu Oya Train & Nine Arch', image: '/Little Adam’s Peak.webp', tone: 'forest' },
  { name: 'Yala National Park', tag: 'Dawn 4×4 Leopard & Elephant Safaris', image: '/leopard4.webp', tone: 'sun' },
  { name: 'Weligama & Galle Fort', tag: 'Southern Palm Bays & Dutch Ramparts', image: '/men.webp', objectPosition: '58% 55%', tone: 'ocean' },
];

export default function HomeContent() {
  const featuredTours = TOUR_PACKAGES.slice(0, 6);

  return (
    <main>
      {/* 01 — Interactive Hero Image Gallery */}
      <Section01InteractiveHero />

      {/* 02 — Trust Strip */}
      <section className="mx-auto -mt-5 relative z-20 max-w-[1140px] px-4 sm:px-8">
        <div className="grid gap-3 rounded-[20px] border border-[#D4E8DA] bg-white p-4 shadow-lg sm:grid-cols-3 sm:p-5">
          {[
            { badge: '★ 5.0 Guest Reviews (Sample)', sub: 'Verified private round tours across Sri Lanka' },
            { badge: 'Private Driver-Guides', sub: 'Licensed, English-speaking local hosts' },
            { badge: '24/7 WhatsApp Care', sub: 'Fast custom quotes & live on-trip support' },
          ].map((item) => (
            <div
              key={item.badge}
              className="flex flex-col justify-center rounded-xl bg-[#EFF8F1] px-4 py-3 text-center sm:text-left"
            >
              <span className="font-display text-sm font-extrabold uppercase tracking-wide text-[#0B7A35]">
                {item.badge}
              </span>
              <span className="mt-0.5 text-xs font-semibold text-[#2D5E46]">{item.sub}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 03 — Travel Styles Marquee Ticker (modeled on Travel-Sample Section 02) */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-6 text-center sm:px-10">
          <SectionTag label="Tour Categories" />
          <h2 className="font-display mt-4 text-3xl font-extrabold uppercase tracking-tight text-[#0B7A35] sm:text-5xl">
            <LetterReveal text="DISCOVER" />{' '}
            <span className="text-[#0E2A23] underline decoration-[#FECE04] decoration-4 underline-offset-8">
              <LetterReveal text="Adventures" />
            </span>{' '}
            <LetterReveal text="THAT FIT YOU" />
          </h2>
          <p
            className="mx-auto mt-3 max-w-xl text-base text-[#2D5E46]"
            style={{ willChange: 'transform', opacity: '0', transform: 'translateY(20px)' }}
          >
            Sample copy: Browse Sri Lanka by mood—ancient heritage, misty highlands,
            wildlife parks, or calm southern beaches.
          </p>
        </div>

        <div className="mt-10">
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
                  className="lil-card-hover relative block h-[340px] w-[250px] overflow-hidden rounded-[20px] border border-[#D4E8DA] shadow-md no-underline sm:h-[370px] sm:w-[275px]"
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
                  <span className="absolute top-3.5 left-3.5 z-20 rounded-md bg-[#FFF8EB] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#0B7A35]">
                    Travel Your Way
                  </span>
                  <div className="absolute inset-x-0 bottom-0 z-20 flex items-center justify-between p-4">
                    <h3 className="font-display text-2xl font-extrabold text-white">
                      {style.title}
                    </h3>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FECE04] text-[#0E2A23]">
                      →
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </Ticker>
        </div>
      </section>

      {/* 04 — Interactive Promise Signposts (modeled on Travel-Sample Section 03) */}
      <section className="bg-[#EFF8F1] py-16 sm:py-20">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-6 lg:grid-cols-12 sm:px-10">
          <div className="min-w-0 lg:col-span-5">
            <SectionTag label="Why Leisure In Lanka" />
            <h2 className="font-display mt-4 text-3xl font-extrabold uppercase tracking-tight text-[#0B7A35] sm:text-5xl">
              <LetterReveal text="LOCAL CARE AT" />{' '}
              <span className="text-[#0E2A23]">
                <LetterReveal text="EVERY MILE." />
              </span>
            </h2>
            <p
              className="mt-4 text-base leading-relaxed text-[#2D5E46]"
              style={{ willChange: 'transform', opacity: '0', transform: 'translateY(20px)' }}
            >
              Sample copy: Tap each directional signpost to preview how our private
              driver-guides and planning team look after your trip.
            </p>
            <div className="mt-6 h-[210px] overflow-hidden rounded-[22px] border border-[#D4E8DA] shadow-md">
              <ImageSpace
                src="/madu.webp"
                label="Feature Photo · Driver-Guide & Guests"
                objectPosition="center 60%"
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
      <section className="mx-auto max-w-[1200px] px-6 py-16 sm:px-10 sm:py-20">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionTag label="Featured Packages" />
            <h2 className="font-display mt-4 text-3xl font-extrabold uppercase tracking-tight text-[#0B7A35] sm:text-5xl">
              <LetterReveal text="POPULAR SRI LANKA" />{' '}
              <span className="text-[#0E2A23]">
                <LetterReveal text="TOURS" />
              </span>
            </h2>
            <p className="mt-2 text-sm font-semibold text-[#2D5E46]">
              5 Days ($350 USD) · 7 Days ($485 USD) · 9-Day Highlights · 14 Days ($980 USD) — all packages can be customized.
            </p>
          </div>
          <CtaButton href="/tours" tone="yellow">
            View All Packages
          </CtaButton>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredTours.map((tour) => (
            <TourCard key={tour.slug} tour={tour} />
          ))}
        </div>
      </section>

      {/* 06 — Scroll-Linked Plan Your Journey Route (modeled on Travel-Sample Section 06) */}
      <section className="bg-[#EFF8F1] py-16 sm:py-20">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-6 lg:grid-cols-12 sm:px-10">
          <div className="relative min-w-0 space-y-5 lg:col-span-6">
            {/* Scroll-linked rotating stamp */}
            <div
              data-spin-on-scroll=""
              aria-hidden="true"
              className="mb-2 inline-flex h-20 w-20 items-center justify-center rounded-full border-2 border-dashed border-[#0B7A35] bg-[#FECE04] text-center text-[10px] font-extrabold uppercase tracking-wider text-[#0E2A23] shadow-sm"
            >
              GO SEE
              <br />
              LANKA
            </div>

            <SectionTag label="How It Works" />
            <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-[#0B7A35] sm:text-5xl">
              <LetterReveal text="FROM IDEA TO" />{' '}
              <span className="text-[#0E2A23]">
                <LetterReveal text="ISLAND ROAD" />
              </span>
            </h2>
            <p className="text-base leading-relaxed text-[#2D5E46]">
              Sample copy: Share your arrival dates, preferred pace, and favourite
              stops. We map a seamless route and send a transparent package quote within
              24 hours.
            </p>

            <div className="grid gap-3 pt-2 sm:grid-cols-3">
              {[
                { step: '01', title: 'Tell Us Your Dates', desc: 'Pick a package or custom stops' },
                { step: '02', title: 'Refine Together', desc: 'Adjust stays & travel tempo' },
                { step: '03', title: 'Travel Carefree', desc: 'Meet your guide at Colombo Airport' },
              ].map((s) => (
                <div
                  key={s.step}
                  className="rounded-2xl border border-[#D4E8DA] bg-white p-4 shadow-sm"
                >
                  <span className="text-xs font-extrabold text-[#0B7A35]">{s.step}</span>
                  <h3 className="font-display mt-1 text-sm font-extrabold text-[#0E2A23]">
                    {s.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#2D5E46]">{s.desc}</p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <CtaButton href="/contact" tone="green">
                Request Custom Quote
              </CtaButton>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <OpenAirFlightRoute />
          </div>
        </div>
      </section>

      {/* 07 — Top Sri Lanka Destinations Image Spaces */}
      <section className="mx-auto max-w-[1200px] px-6 py-16 sm:px-10 sm:py-20">
        <div className="text-center">
          <SectionTag label="Top Destinations" />
          <h2 className="font-display mt-4 text-3xl font-extrabold uppercase tracking-tight text-[#0B7A35] sm:text-5xl">
            <LetterReveal text="PLACES WE LOVE" />{' '}
            <span className="text-[#0E2A23]">
              <LetterReveal text="TO SHOW YOU" />
            </span>
          </h2>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {DESTINATIONS.map((dest) => (
            <Link
              key={dest.name}
              href="/tours"
              className={`lil-card-hover relative block h-[250px] overflow-hidden rounded-[22px] border border-[#D4E8DA] shadow-md no-underline ${dest.span || ''}`}
              style={{
                willChange: 'transform',
                opacity: '0.9',
                transform: 'scale(0.94)',
              }}
            >
              <ImageSpace
                src={dest.image}
                label={`Destination · ${dest.name}`}
                objectPosition={dest.objectPosition}
                sizes={dest.span ? '(max-width: 768px) 100vw, 760px' : '(max-width: 768px) 100vw, 380px'}
                ratio={dest.span ? '16:9 · Featured Grid' : '4:3 · Destination Grid'}
                tone={dest.tone}
                legibilityFade
                badgePosition="top-right"
                className="h-full w-full"
              />
              <div className="absolute inset-x-0 bottom-0 z-20 p-5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#FECE04]">
                  {dest.tag}
                </p>
                <h3 className="font-display mt-0.5 text-2xl font-extrabold text-white">
                  {dest.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 08 — Traveller Stories QuoteDeck */}
      <section className="overflow-x-clip bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-10">
          <div className="mb-10 text-center">
            <SectionTag label="Traveller Stories" />
            <h2 className="font-display mt-4 text-3xl font-extrabold uppercase tracking-tight text-[#0B7A35] sm:text-5xl">
              <LetterReveal text="KIND WORDS FROM" />{' '}
              <span className="text-[#0E2A23]">
                <LetterReveal text="THE ROAD" />
              </span>
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-sm text-[#2D5E46]">
              Drag the top card left or right, or use the buttons to flip through sample guest stories.
            </p>
          </div>
          <QuoteDeck />
        </div>
      </section>

      {/* 09 — Hanging Photo Gallery Clothesline */}
      <HangingPhotoGallery />

      {/* 10 — Closing CTA Banner */}
      <section className="mx-auto max-w-[1200px] px-6 pt-16 sm:px-10">
        <div className="relative overflow-hidden rounded-[28px] bg-[#0E2A23] p-8 text-white shadow-xl sm:p-14">
          <div className="pointer-events-none absolute inset-0 opacity-35">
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
            <SectionTag label="Your Next Chapter Starts Here" tone="dark" />
            <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight sm:text-5xl">
              READY TO EXPLORE{' '}
              <span className="text-[#FECE04]">OUR SRI LANKA?</span>
            </h2>
            <p className="text-base leading-relaxed text-[#FFF8EB]/90">
              Sample closing text: Browse our curated tour packages, inspect the
              interactive hero &amp; gallery spaces, or message our local planners directly.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <CtaButton href="/contact" tone="yellow">
                Plan My Trip
              </CtaButton>
              <CtaButton href="/gallery" tone="outline">
                Open Gallery Showcase
              </CtaButton>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
