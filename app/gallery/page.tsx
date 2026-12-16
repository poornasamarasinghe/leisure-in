import type { Metadata } from 'next';
import React from 'react';
import PageFrame from '@/components/layout/PageFrame';
import PageHeader from '@/components/ui/PageHeader';
import Section01InteractiveHero from '@/components/home/Section01InteractiveHero';
import { HERO_SCENES } from '@/data/heroScenes';
import HangingPhotoGallery from '@/components/home/HangingPhotoGallery';
import SectionTag from '@/components/ui/SectionTag';
import ImageSpace from '@/components/ui/ImageSpace';
import LetterReveal from '@/components/motion/LetterReveal';
import CtaButton from '@/components/ui/CtaButton';

export const metadata: Metadata = {
  title: 'Hero Section & Photo Gallery',
  description:
    'Interactive hero section image gallery showcase, hanging postcard clothesline, and Sri Lanka photography slot layout.',
};

export default function GalleryPage() {
  return (
    <PageFrame>
      <main>
        <PageHeader
          eyebrow="Hero & Photo Showcase"
          title="HERO SECTION"
          accentWord="IMAGE GALLERY"
          subtitle="Sample gallery showcase: Below is the interactive 4-scene Hero Gallery component, followed by its individual full-bleed image spaces and the animated hanging postcard clothesline."
        />

        {/* Embedded Interactive Hero Gallery */}
        <section className="mx-auto max-w-[1200px] px-5 pb-14 sm:px-8">
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-extrabold uppercase text-[#0B7A35]">
              Live Hero Gallery Preview
            </h2>
            <span className="rounded-full bg-[#EFF8F1] px-3 py-1 text-xs font-extrabold text-[#0B7A35]">
              Click tickets or swipe on mobile
            </span>
          </div>
          <Section01InteractiveHero embedded />
        </section>

        {/* Individual Hero Gallery Scene Slots */}
        <section className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8">
          <SectionTag label="Hero Slot Breakdown" />
          <h2 className="font-display mt-4 text-3xl font-extrabold uppercase text-[#0E2A23] sm:text-4xl">
            <LetterReveal text="4 HERO SCENE" />{' '}
            <span className="text-[#0B7A35]">
              <LetterReveal text="IMAGE SPACES" />
            </span>
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#2D5E46]">
            Sample notes: Each hero slide transitions with 3D perspective crossfade,
            passing mist silhouette, and a matching 3D tilted postcard preview.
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
                    ratio="16:9 · 1920×1080"
                    tone={scene.tone}
                    legibilityFade
                    badgePosition="top-right"
                    className="h-full w-full"
                  />
                </div>
                <div className="p-3">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0B7A35]">
                    Scene {String(idx + 1).padStart(2, '0')} · {scene.tag}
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

        {/* Editorial Grid Image Spaces */}
        <section className="mx-auto max-w-[1200px] px-5 pt-14 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <SectionTag label="Editorial Photo Slots" />
              <h2 className="font-display mt-3 text-3xl font-extrabold uppercase text-[#0E2A23]">
                Regional Image Spaces
              </h2>
            </div>
            <CtaButton href="/tours" tone="green">
              Browse Tour Packages
            </CtaButton>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { label: 'Wildlife · Yala & Elephant Plains', src: '/yala6.webp', ratio: '4:3', tone: 'sun' as const },
              { label: 'Culture · Dambulla Cave Temple', src: '/dambulla.webp', ratio: '4:3', tone: 'earth' as const },
              { label: 'Coast · Stilt Fishermen Dawn', src: '/men.webp', ratio: '4:3', tone: 'ocean' as const },
              { label: 'Highlands · Horton Plains Mist', src: '/horton plains.webp', ratio: '4:3', tone: 'forest' as const },
              { label: 'Adventure · Kitulgala White Water', src: '/rafting.webp', ratio: '4:3', tone: 'emerald' as const },
              { label: 'Tea Country · Nuwara Eliya Estate', src: '/nuwaraeliya2.webp', ratio: '4:3', tone: 'mist' as const },
            ].map((slot) => (
              <div
                key={slot.label}
                className="lil-card-hover h-[220px] overflow-hidden rounded-[20px] border border-[#D4E8DA] shadow-sm"
              >
                <ImageSpace
                  src={slot.src}
                  label={slot.label}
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
