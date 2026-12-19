import type { Metadata } from 'next';
import React from 'react';
import PageFrame from '@/components/layout/PageFrame';
import Section01InteractiveHero from '@/components/home/Section01InteractiveHero';
import { HERO_SCENES } from '@/data/heroScenes';
import HangingPhotoGallery from '@/components/home/HangingPhotoGallery';
import SectionTag from '@/components/ui/SectionTag';
import ImageSpace from '@/components/ui/ImageSpace';
import LetterReveal from '@/components/motion/LetterReveal';
import CtaButton from '@/components/ui/CtaButton';

export const metadata: Metadata = {
  title: 'Sri Lanka Travel Gallery',
  description:
    'Explore Sri Lanka photography from Leisure In Lanka Tours: ancient kingdoms, tea highlands, Yala wildlife safaris, and golden southern beaches.',
};

const HERO_MOSAIC = [
  {
    src: '/pidurangala.webp',
    label: 'Sigiriya Sunrise',
    tag: 'Cultural Triangle',
    tone: 'emerald' as const,
  },
  {
    src: '/nuwaraeliya.webp',
    label: 'Nuwara Eliya Tea Hills',
    tag: 'Tea Country',
    tone: 'forest' as const,
  },
  {
    src: '/yala safari.webp',
    label: 'Yala Safari Wilderness',
    tag: 'Wildlife',
    tone: 'sun' as const,
  },
  {
    src: '/mirissa3.webp',
    label: 'Southern Palm Coast',
    tag: 'Beach & Coast',
    tone: 'ocean' as const,
  },
];

export default function GalleryPage() {
  return (
    <PageFrame>
      <main>
        {/* Redesigned Gallery Hero Section — Theme A Emerald & Sun Yellow */}
        <section className="mx-auto max-w-[1200px] px-4 pt-6 pb-10 sm:px-8 sm:pt-12">
          <div
            className="relative overflow-hidden rounded-[24px] border border-[#0B7A35]/40 p-6 text-white shadow-xl sm:rounded-[30px] sm:p-10 lg:p-12"
            style={{
              background:
                'linear-gradient(145deg, #0E2A23 0%, #094524 58%, #0B7A35 100%)',
            }}
          >
            {/* Subtle sun-yellow ambient glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full opacity-20 blur-3xl"
              style={{ background: '#FECE04' }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full opacity-20 blur-3xl"
              style={{ background: '#85D200' }}
            />

            <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left Narrative Column */}
              <div className="min-w-0 lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#FECE04]/40 bg-[#0E2A23]/70 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#FECE04]">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#FECE04]" />
                  <span>Island Travel Gallery</span>
                </div>

                <h1 className="font-display mt-5 text-3xl font-extrabold uppercase tracking-tight text-white sm:text-5xl lg:text-6xl">
                  <LetterReveal text="SRI LANKA" variant="zoom" />{' '}
                  <span className="block text-[#FECE04]">
                    <LetterReveal text="THROUGH OUR LENS" variant="zoom" />
                  </span>
                </h1>

                <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#FFF8EB]/90 sm:text-lg">
                  From sunrise climbs over ancient kingdoms and misty mountain rail
                  journeys through tea country to dawn leopard tracks and calm southern
                  bays—step inside the Sri Lanka moments curated for your private tour.
                </p>

                <div className="mt-6 flex flex-wrap gap-2.5 text-xs font-bold text-[#FFF8EB]">
                  {[
                    'Heritage & Culture',
                    'Tea Hills & Trains',
                    'Wildlife Safaris',
                    'Southern Beaches',
                  ].map((pill) => (
                    <span
                      key={pill}
                      className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 backdrop-blur-sm"
                    >
                      {pill}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <CtaButton href="/tours" tone="yellow">
                    Explore Tour Packages
                  </CtaButton>
                  <CtaButton href="/contact" tone="outline">
                    Plan My Trip
                  </CtaButton>
                </div>
              </div>

              {/* Right Postcard Mosaic Collage */}
              <div className="min-w-0 lg:col-span-5">
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {HERO_MOSAIC.map((item, idx) => (
                    <div
                      key={item.label}
                      className={`lil-card-hover overflow-hidden rounded-[18px] border border-[#FFF8EB]/30 bg-[#FFF8EB] p-1.5 shadow-lg ${
                        idx % 2 === 1 ? 'sm:translate-y-3' : ''
                      }`}
                    >
                      <div className="relative h-[135px] overflow-hidden rounded-[13px] sm:h-[160px]">
                        <ImageSpace
                          src={item.src}
                          label={item.label}
                          priority={idx < 2}
                          sizes="(max-width: 640px) 45vw, 240px"
                          ratio="4:3"
                          tone={item.tone}
                          legibilityFade
                          badgePosition="top-right"
                          className="h-full w-full"
                        />
                        <div className="absolute inset-x-0 bottom-0 z-20 p-2.5">
                          <span className="block text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#FECE04]">
                            {item.tag}
                          </span>
                          <p className="truncate font-display text-xs font-extrabold text-white sm:text-sm">
                            {item.label}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive 4-Scene Island Showcase */}
        <section className="mx-auto max-w-[1200px] px-5 pb-14 sm:px-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-extrabold uppercase text-[#0B7A35]">
              Interactive Island Spotlight
            </h2>
            <span className="rounded-full bg-[#EFF8F1] px-3.5 py-1 text-xs font-extrabold text-[#0B7A35]">
              Select a ticket or swipe to explore
            </span>
          </div>
          <Section01InteractiveHero embedded />
        </section>

        {/* Four Signature Sri Lanka Scenes */}
        <section className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8">
          <SectionTag label="Island Highlights" />
          <h2 className="font-display mt-4 text-3xl font-extrabold uppercase text-[#0E2A23] sm:text-4xl">
            <LetterReveal text="FOUR SIGNATURES OF" />{' '}
            <span className="text-[#0B7A35]">
              <LetterReveal text="SRI LANKA" />
            </span>
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#2D5E46]">
            Discover the distinct landscapes woven into our private itineraries—ancient
            stone citadels, emerald highland trails, wildlife parks, and warm coastal towns.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {HERO_SCENES.map((scene, idx) => (
              <div
                key={scene.name}
                style={{
                  willChange: 'transform',
                  opacity: '0.9',
                  transform: 'scale(0.93)',
                }}
                className="lil-card-hover overflow-hidden rounded-[22px] border border-[#D4E8DA] bg-white p-3 shadow-sm"
              >
                <div className="h-[220px] overflow-hidden rounded-[16px]">
                  <ImageSpace
                    src={scene.image}
                    label={scene.slotLabel}
                    sizes="(max-width: 768px) 100vw, 560px"
                    ratio="16:9 · Island Highlight"
                    tone={scene.tone}
                    legibilityFade
                    badgePosition="top-right"
                    className="h-full w-full"
                  />
                </div>
                <div className="p-3">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0B7A35]">
                    Region {String(idx + 1).padStart(2, '0')} · {scene.tag}
                  </span>
                  <h3 className="font-display mt-1 text-xl font-extrabold text-[#0E2A23]">
                    {scene.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#2D5E46]">{scene.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Hanging Postcards Gallery */}
        <HangingPhotoGallery />

        {/* Island Regions Photo Grid */}
        <section className="mx-auto max-w-[1200px] px-5 pt-14 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <SectionTag label="Island Moments" />
              <h2 className="font-display mt-3 text-3xl font-extrabold uppercase text-[#0E2A23]">
                Across Hills, Parks &amp; Coast
              </h2>
            </div>
            <CtaButton href="/tours" tone="green">
              Browse Tour Packages
            </CtaButton>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { label: 'Wildlife · Yala & Elephant Plains', src: '/elephants-herd.webp', objectPosition: 'center 35%', ratio: '4:3', tone: 'sun' as const },
              { label: 'Culture · Dambulla Cave Temple', src: '/dambulla.webp', ratio: '4:3', tone: 'earth' as const },
              { label: 'Coast · Stilt Fishermen Dawn', src: '/men.webp', ratio: '4:3', tone: 'ocean' as const },
              { label: 'Highlands · Horton Plains Mist', src: '/horton plains.webp', ratio: '4:3', tone: 'forest' as const },
              { label: 'Adventure · Kitulgala White Water', src: '/rafting.webp', ratio: '4:3', tone: 'emerald' as const },
              { label: 'Tea Country · Nuwara Eliya Estate', src: '/nuwaraeliya2.webp', ratio: '4:3', tone: 'mist' as const },
              { label: 'Safari · Guests & Driver-Guide Jeep', src: '/safari-guests-jeep.webp', objectPosition: 'center 35%', ratio: '4:3', tone: 'emerald' as const },
              { label: 'Family · Sigiriya Viewpoint', src: '/family-sigiriya.webp', objectPosition: 'center 30%', ratio: '4:3', tone: 'sun' as const },
              { label: 'Hill Rail · Scenic Train Journey', src: '/guest-train.webp', objectPosition: 'center 35%', ratio: '4:3', tone: 'forest' as const },
              { label: 'Local Life · Fresh King Coconut Stop', src: '/king-coconut-stop.webp', objectPosition: 'center 35%', ratio: '4:3', tone: 'earth' as const },
              { label: 'Village Hospitality · Traditional Lunch', src: '/village-lunch.webp', objectPosition: 'center 35%', ratio: '4:3', tone: 'emerald' as const },
              { label: 'Romance · Sunset Beach Arch', src: '/honeymoon-arch.webp', objectPosition: 'center 35%', ratio: '4:3', tone: 'ocean' as const },
            ].map((slot) => (
              <div
                key={slot.label}
                className="lil-card-hover h-[220px] overflow-hidden rounded-[20px] border border-[#D4E8DA] shadow-sm"
              >
                <ImageSpace
                  src={slot.src}
                  label={slot.label}
                  objectPosition={slot.objectPosition}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                  ratio={slot.ratio}
                  tone={slot.tone}
                  className="h-full w-full"
                />
              </div>
            ))}
          </div>
        </section>
      </main>
    </PageFrame>
  );
}
