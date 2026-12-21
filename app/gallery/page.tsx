import type { Metadata } from 'next';
import React from 'react';
import PageFrame from '@/components/layout/PageFrame';
import HangingPhotoGallery from '@/components/home/HangingPhotoGallery';
import SectionTag from '@/components/ui/SectionTag';
import ImageSpace from '@/components/ui/ImageSpace';
import LetterReveal from '@/components/motion/LetterReveal';
import CtaButton from '@/components/ui/CtaButton';
import { WHATSAPP_GALLERY_IMAGES } from '@/data/galleryWhatsapp';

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
    <PageFrame home>
      <main>
        {/* Redesigned Full-Bleed Gallery Hero Section — Theme A Emerald & Sun Yellow */}
        <section
          className="relative overflow-hidden text-white"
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

          <div className="relative z-10 mx-auto max-w-[1200px] px-5 pt-24 pb-10 sm:px-8 sm:pt-28 sm:pb-12">
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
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

        {/* Hanging Postcards Gallery */}
        <HangingPhotoGallery />

        {/* Island Regions Photo Grid */}
        <section className="mx-auto max-w-[1200px] px-5 pt-10 sm:px-8">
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

        {/* Guest & Tour Moments (70 Photos) */}
        <section className="mx-auto max-w-[1200px] px-5 pt-10 pb-6 sm:px-8 sm:pt-12">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <SectionTag label="On The Road" />
              <h2 className="font-display mt-3 text-3xl font-extrabold uppercase text-[#0E2A23]">
                Guest &amp; Tour Moments
              </h2>
            </div>
            <p className="text-sm font-medium text-[#466357]">
              {WHATSAPP_GALLERY_IMAGES.length} real snapshots from our private island journeys
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHATSAPP_GALLERY_IMAGES.map((src, index) => (
              <div
                key={src}
                className="lil-card-hover h-[220px] overflow-hidden rounded-[20px] border border-[#D4E8DA] shadow-sm"
              >
                <ImageSpace
                  src={src}
                  label={`Sri Lanka Tour Moment ${index + 1}`}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                  ratio="4:3"
                  tone={index % 2 === 0 ? 'emerald' : 'sun'}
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
