import React from 'react';
import Ticker from '@/components/motion/Ticker';
import LetterReveal from '@/components/motion/LetterReveal';
import SectionTag from '@/components/ui/SectionTag';
import ImageSpace, { ImageSpaceTone } from '@/components/ui/ImageSpace';

const PRINTS: {
  caption: string;
  slotLabel: string;
  image: string;
  objectPosition?: string;
  tone: ImageSpaceTone;
  cls: string;
  restAngle: string;
}[] = [
  {
    caption: 'Sigiriya dawn',
    slotLabel: 'Print 01 · Sigiriya Mist',
    image: '/pidurangala.webp',
    tone: 'emerald',
    cls: 'gallery-hanging-print-1 gallery-hanging-print-odd',
    restAngle: '-5deg',
  },
  {
    caption: 'Wild elephants',
    slotLabel: 'Print 02 · Minneriya & Udawalawe',
    image: '/elephants-herd.webp',
    objectPosition: 'center 35%',
    tone: 'forest',
    cls: 'gallery-hanging-print-2 gallery-hanging-print-even',
    restAngle: '2deg',
  },
  {
    caption: 'Highland train',
    slotLabel: 'Print 03 · Scenic Mountain Rail',
    image: '/guest-train.webp',
    objectPosition: 'center 35%',
    tone: 'sun',
    cls: 'gallery-hanging-print-3 gallery-hanging-print-odd',
    restAngle: '5deg',
  },
  {
    caption: 'Roadside thambili',
    slotLabel: 'Print 04 · Fresh King Coconut Stop',
    image: '/king-coconut-stop.webp',
    objectPosition: 'center 35%',
    tone: 'earth',
    cls: 'gallery-hanging-print-4 gallery-hanging-print-even',
    restAngle: '-3deg',
  },
  {
    caption: 'Galle ramparts',
    slotLabel: 'Print 05 · Fort Lighthouse',
    image: '/men.webp',
    tone: 'ocean',
    cls: 'gallery-hanging-print-5 gallery-hanging-print-odd',
    restAngle: '4deg',
  },
  {
    caption: 'Southern palms',
    slotLabel: 'Print 06 · Mirissa Sunset',
    image: '/mirissa3.webp',
    tone: 'mist',
    cls: 'gallery-hanging-print-6 gallery-hanging-print-even',
    restAngle: '-2deg',
  },
];

/**
 * HangingPhotoGallery — reproduces Travel-Sample's Section 12 clothesline gallery:
 * woven rope, wooden clothespins, swaying polaroid ImageSpaces gated by LoopGate,
 * continuous draggable Ticker, and spring hover tilt.
 */
export default function HangingPhotoGallery() {
  return (
    <section className="overflow-hidden bg-[#FCFBF8] py-10 sm:py-12">
      <div className="mx-auto max-w-[1200px] px-6 text-center sm:px-10">
        <SectionTag label="Postcards From Sri Lanka" />
        <h2 className="font-display mt-4 text-4xl font-medium tracking-tight text-[#0B221C] sm:text-5xl">
          <LetterReveal text="Collect moments," />{' '}
          <span className="italic text-[#124C36]">
            <LetterReveal text="not things." />
          </span>
        </h2>
        <p
          className="mx-auto mt-3 max-w-xl text-sm text-[#466357] sm:text-base"
          style={{ willChange: 'transform', opacity: '0', transform: 'translateY(24px)' }}
        >
          Drag or hover the hanging postcards below—snapshots captured across Sri
          Lanka’s hill country, heritage forts, and wildlife parks.
        </p>
      </div>

      {/* Clothesline rope + continuous Ticker */}
      <div className="relative mt-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-3 z-0 h-1.5"
          style={{
            background:
              'repeating-linear-gradient(125deg, #8E532C 0px, #8E532C 6px, #704623 6px, #704623 12px)',
            boxShadow: '0 2px 4px rgba(62, 51, 40, 0.25)',
          }}
        />

        <Ticker
          velocity={29}
          phoneVelocity={23}
          hoverModifier={0}
          enableDrag
          className="relative z-10 cursor-grab select-none overflow-x-clip py-3 active:cursor-grabbing"
          ulStyle={{
            display: 'flex',
            listStyle: 'none',
            padding: 0,
            margin: 0,
            gap: '32px',
            alignItems: 'flex-start',
          }}
        >
          {PRINTS.map((print, idx) => (
            <li key={idx} className="shrink-0">
              <figure
                className={`${print.cls} relative pt-5`}
                style={{
                  transform: `rotate(${print.restAngle})`,
                  transformOrigin: '50% 7%',
                }}
              >
                {/* Wooden clothespin */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 left-1/2 z-20 flex h-8 w-3.5 -translate-x-1/2 flex-col items-center justify-between rounded-sm border border-[#453528]/40 bg-[#A86C34] py-1 shadow-sm"
                >
                  <span className="h-1 w-4 rounded-full bg-[#D4E8DA]" />
                </div>

                {/* Printed polaroid frame */}
                <div className="gallery-printed-photograph w-[210px] rounded-[10px] border border-[#D4E8DA] bg-[#FFF8EB] p-2.5 pb-4 shadow-[4px_12px_22px_-8px_rgba(62,51,40,0.24)] sm:w-[244px]">
                  <div className="h-[155px] w-full overflow-hidden rounded-[6px] sm:h-[175px]">
                    <ImageSpace
                      src={print.image}
                      label={print.slotLabel}
                      objectPosition={print.objectPosition}
                      loading="eager"
                      sizes="250px"
                      ratio="4:3 · Polaroid"
                      tone={print.tone}
                      className="h-full w-full"
                    />
                  </div>
                  <p className="font-hand mt-2.5 text-center text-2xl text-[#0E2A23]">
                    {print.caption}
                  </p>
                </div>
              </figure>
            </li>
          ))}
        </Ticker>
      </div>
    </section>
  );
}
