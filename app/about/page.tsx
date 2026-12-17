import type { Metadata } from 'next';
import React from 'react';
import PageFrame from '@/components/layout/PageFrame';
import PageHeader from '@/components/ui/PageHeader';
import SectionTag from '@/components/ui/SectionTag';
import LetterReveal from '@/components/motion/LetterReveal';
import ImageSpace from '@/components/ui/ImageSpace';
import CtaButton from '@/components/ui/CtaButton';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Meet Leisure In Lanka Tours—our local Sri Lankan story, values, licensed driver-guides, and commitment to warm private travel.',
};

const VALUES = [
  {
    title: 'Warm Local Hospitality',
    desc: 'Sample value text: We welcome guests like visiting friends—introducing family-run kitchens, quiet viewpoints, and real island stories.',
  },
  {
    title: 'Unhurried Private Pace',
    desc: 'Sample value text: Every route leaves room to linger at a temple courtyard, pause for street-side tea, or change plans when the weather shifts.',
  },
  {
    title: 'Transparent & Safe',
    desc: 'Sample value text: Licensed tourist vehicles, clear upfront package quotes, and attentive 24/7 WhatsApp support from arrival to departure.',
  },
];

const GUIDES = [
  {
    name: 'Kasun Perera (Sample)',
    role: 'Senior Chauffeur-Guide · 11 Years',
    languages: 'English · Sinhala',
    bio: 'Sample bio: Specialist in Cultural Triangle heritage sites, wildlife photography timings, and family round tours.',
    image: '/ritigala.webp',
    tone: 'emerald' as const,
  },
  {
    name: 'Nimali Fernando (Sample)',
    role: 'Trip Planner & Concierge Lead',
    languages: 'English · German',
    bio: 'Sample bio: Designs tailor-made itineraries, coordinates boutique stays, and keeps guests updated on WhatsApp.',
    image: '/horton plains.webp',
    tone: 'forest' as const,
  },
  {
    name: 'Roshan Silva (Sample)',
    role: 'Highland & Safari Driver-Guide · 8 Years',
    languages: 'English · French',
    bio: 'Sample bio: Knows every scenic viewpoint between Kandy, Ella, and Yala, plus the best local lunch spots.',
    image: '/rafting.webp',
    tone: 'ocean' as const,
  },
];

export default function AboutPage() {
  return (
    <PageFrame>
      <main>
        <PageHeader
          eyebrow="Our Story"
          title="WE’LL SHOW YOU"
          accentWord="OUR SRI LANKA"
          subtitle="Sample About Us copy: Born in Sri Lanka with a love for unhurried road trips, Leisure In Lanka Tours pairs private chauffeur-guides with thoughtful local planning."
          imageSrc="/yala6.webp"
          imageLabel="About Hero · Team & Elephant Landscape"
          imageTone="emerald"
        />

        {/* Manifesto & Dual Image Spaces */}
        <section className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <SectionTag label="Who We Are" />
              <h2 className="font-display text-3xl font-extrabold uppercase text-[#0B7A35] sm:text-4xl">
                <LetterReveal text="LOCAL HOSTS," />{' '}
                <span className="text-[#0E2A23]">
                  <LetterReveal text="TAILOR-MADE ROADS" />
                </span>
              </h2>
              <p className="text-base leading-relaxed text-[#2D5E46]">
                Sample story paragraph: Sri Lanka is compact on the map yet wonderfully
                diverse—ancient stone cities in the morning, misty tea hills by
                afternoon, and wild elephant plains or golden beaches the next day.
              </p>
              <p className="text-base leading-relaxed text-[#2D5E46]">
                Sample story paragraph: Instead of rigid group buses, we pair you with a
                dedicated driver-guide and an itinerary built around your interests, so
                every day feels relaxed, safe, and personal.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <CtaButton href="/tours" tone="yellow">
                  Explore Tours
                </CtaButton>
                <CtaButton href="/contact" tone="green">
                  Meet Our Planners
                </CtaButton>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
              <div
                style={{
                  willChange: 'transform',
                  opacity: '0.9',
                  transform: 'scale(0.92) rotate(-2deg)',
                }}
                data-reveal-to="rotate(-1deg)"
                className="h-[290px] overflow-hidden rounded-[22px] border border-[#D4E8DA] shadow-md"
              >
                <ImageSpace
                  src="/zip.webp"
                  label="Adventure Slot · Ella Zipline & Highlands"
                  objectPosition="center 35%"
                  sizes="(max-width: 640px) 100vw, 290px"
                  ratio="3:4 · Story Portrait"
                  tone="sun"
                  className="h-full w-full"
                />
              </div>
              <div
                style={{
                  willChange: 'transform',
                  opacity: '0.9',
                  transform: 'scale(0.92) rotate(2deg)',
                }}
                data-reveal-to="rotate(1deg)"
                className="h-[290px] overflow-hidden rounded-[22px] border border-[#D4E8DA] shadow-md sm:mt-8"
              >
                <ImageSpace
                  src="/knuckles.webp"
                  label="Landscape Slot · Knuckles Mountain Range"
                  sizes="(max-width: 640px) 100vw, 290px"
                  ratio="3:4 · Story Detail"
                  tone="forest"
                  className="h-full w-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="bg-[#EFF8F1] py-14 sm:py-16">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <div className="text-center">
              <SectionTag label="Our Values" />
              <h2 className="font-display mt-3 text-3xl font-extrabold uppercase text-[#0E2A23] sm:text-4xl">
                What Guides Every Journey
              </h2>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {VALUES.map((val, i) => (
                <div
                  key={val.title}
                  style={{
                    willChange: 'transform',
                    opacity: '0',
                    transform: 'translateY(28px)',
                  }}
                  className="rounded-[22px] border border-[#D4E8DA] bg-white p-6 shadow-sm"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FECE04] font-display text-sm font-extrabold text-[#0E2A23]">
                    0{i + 1}
                  </span>
                  <h3 className="font-display mt-4 text-xl font-extrabold text-[#0B7A35]">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#2D5E46]">{val.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Meet Your Driver-Guides */}
        <section className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8">
          <div className="text-center">
            <SectionTag label="Meet Your Team" />
            <h2 className="font-display mt-3 text-3xl font-extrabold uppercase text-[#0B7A35] sm:text-4xl">
              Driver-Guides &amp; Trip Planners
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-[#2D5E46]">
              Sample team cards with portrait image spaces ready for real team photos.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {GUIDES.map((guide) => (
              <div
                key={guide.name}
                style={{
                  willChange: 'transform',
                  opacity: '0.9',
                  transform: 'scale(0.94)',
                }}
                className="lil-card-hover overflow-hidden rounded-[22px] border border-[#D4E8DA] bg-white p-4 shadow-sm"
              >
                <div className="h-[220px] overflow-hidden rounded-[16px]">
                  <ImageSpace
                    src={guide.image}
                    label={`Team Specialty · ${guide.name}`}
                    sizes="(max-width: 768px) 100vw, 380px"
                    ratio="4:3 · Guide Photo"
                    tone={guide.tone}
                    className="h-full w-full"
                  />
                </div>
                <div className="pt-4">
                  <span className="inline-block rounded-full bg-[#EFF8F1] px-3 py-1 text-[11px] font-extrabold text-[#0B7A35]">
                    {guide.languages}
                  </span>
                  <h3 className="font-display mt-2 text-lg font-extrabold text-[#0E2A23]">
                    {guide.name}
                  </h3>
                  <p className="text-xs font-bold text-[#0369C4]">{guide.role}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#2D5E46]">{guide.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </PageFrame>
  );
}
