import type { Metadata } from 'next';
import React from 'react';
import PageFrame from '@/components/layout/PageFrame';
import PageHeader from '@/components/ui/PageHeader';
import SectionTag from '@/components/ui/SectionTag';
import LetterReveal from '@/components/motion/LetterReveal';
import ImageSpace from '@/components/ui/ImageSpace';
import CtaButton from '@/components/ui/CtaButton';
import CertificationBadges from '@/components/ui/CertificationBadges';
import VerifiedCertificateCard from '@/components/ui/VerifiedCertificateCard';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Meet Leisure In Lanka Tours—our local Sri Lankan story, values, licensed driver-guides, and commitment to warm private travel.',
};

const VALUES = [
  {
    title: 'Warm Local Hospitality',
    desc: 'We welcome guests like visiting friends—introducing family-run kitchens, quiet viewpoints, and real island stories.',
  },
  {
    title: 'Unhurried Private Pace',
    desc: 'Every route leaves room to linger at a temple courtyard, pause for street-side tea, or adapt plans when the weather shifts.',
  },
  {
    title: 'Transparent & Safe',
    desc: 'Licensed tourist vehicles, clear upfront package quotes, and attentive 24/7 WhatsApp support from arrival to departure.',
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
          subtitle="Born in Sri Lanka with a love for unhurried road trips, Leisure In Lanka Tours pairs private chauffeur-guides with thoughtful local planning."
          imageSrc="/safari-guests-jeep.webp"
          imageLabel="About Hero · Guests & Local Driver-Guide"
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
                Sri Lanka is compact on the map yet wonderfully
                diverse—ancient stone cities in the morning, misty tea hills by
                afternoon, and wild elephant plains or golden beaches the next day.
              </p>
              <p className="text-base leading-relaxed text-[#2D5E46]">
                Instead of rigid group buses, we pair you with a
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

        {/* Our Aim */}
        <section
          aria-labelledby="about-aim-heading"
          className="border-y border-[#D4AF37]/25 bg-[#F4F0E6] py-12 sm:py-16"
        >
          <div className="mx-auto max-w-[920px] px-5 text-center sm:px-8">
            <SectionTag label="Our Aim" />
            <h2
              id="about-aim-heading"
              className="font-display mt-4 text-3xl font-medium tracking-tight text-[#0B221C] sm:text-4xl md:text-5xl"
            >
              Built around the traveller,{' '}
              <span className="italic text-[#124C36]">never a fixed package</span>
            </h2>
            <p className="font-display mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-[#0B221C]/90 sm:text-xl md:text-2xl">
              To plan luxury and adventure Sri Lanka holidays the way we’d want them planned
              for our own family. Properly researched, personally considered, and built around
              the traveller rather than a fixed package. We’re a Colombo-based travel agency,
              which means our team is on the ground year-round ready for 24/7 seamless
              service.
            </p>
            <div className="mx-auto mt-7 h-px w-24 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
          </div>
        </section>

        {/* Values */}
        <section className="bg-[#EFF8F1] py-10 sm:py-12">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <div className="text-center">
              <SectionTag label="Our Values" />
              <h2 className="font-display mt-3 text-3xl font-extrabold uppercase text-[#0E2A23] sm:text-4xl">
                What Guides Every Journey
              </h2>
            </div>

            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {VALUES.map((val, i) => (
                <div
                  key={val.title}
                  style={{
                    willChange: 'transform',
                    opacity: '0',
                    transform: 'translateY(28px)',
                  }}
                  className="border-t-2 border-[#0B7A35] pt-5"
                >
                  <span className="font-display text-sm font-extrabold tracking-widest text-[#0B7A35]">
                    0{i + 1}
                  </span>
                  <h3 className="font-display mt-2 text-xl font-extrabold text-[#0E2A23]">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#2D5E46]">{val.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Official Accreditations & Verified Travelife Certificate */}
        <CertificationBadges
          eyebrow="Licensed & Accredited Island Travel"
          showCaptions
        >
          <VerifiedCertificateCard />
        </CertificationBadges>
      </main>
    </PageFrame>
  );
}
