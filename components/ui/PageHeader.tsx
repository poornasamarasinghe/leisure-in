import React from 'react';
import LetterReveal from '@/components/motion/LetterReveal';
import SectionTag from '@/components/ui/SectionTag';
import ImageSpace, { ImageSpaceTone } from '@/components/ui/ImageSpace';

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  accentWord?: string;
  subtitle: string;
  imageSrc?: string;
  imageLabel?: string;
  imageTone?: ImageSpaceTone;
};

/**
 * Shared editorial sub-page header on a soft botanical wash with clean bottom rule.
 */
export default function PageHeader({
  eyebrow,
  title,
  accentWord,
  subtitle,
  imageSrc,
  imageLabel,
  imageTone = 'emerald',
}: PageHeaderProps) {
  const hasMedia = Boolean(imageSrc || imageLabel);

  return (
    <section className="border-b border-[#D4E8DA] bg-[#EFF8F1]/80 pt-10 pb-10 sm:pt-14 sm:pb-14">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className={hasMedia ? 'lg:col-span-7' : 'lg:col-span-10'}>
            <SectionTag label={eyebrow} />
            <h1 className="font-display mt-4 text-3xl font-extrabold uppercase tracking-tight text-[#0E2A23] sm:text-5xl lg:text-6xl">
              <span className="text-[#0B7A35]">
                <LetterReveal text={title} variant="zoom" />
              </span>
              {accentWord ? (
                <>
                  {' '}
                  <span className="text-[#0E2A23] underline decoration-[#FECE04] decoration-4 underline-offset-8">
                    <LetterReveal text={accentWord} variant="zoom" />
                  </span>
                </>
              ) : null}
            </h1>
            <p
              className="mt-4 max-w-2xl text-base leading-relaxed text-[#2D5E46] sm:text-lg"
              style={{ willChange: 'transform', opacity: '0', transform: 'translateY(20px)' }}
            >
              {subtitle}
            </p>
          </div>

          {hasMedia && (
            <div
              className="lg:col-span-5"
              style={{
                willChange: 'transform',
                opacity: '0.9',
                transform: 'scale(0.95)',
              }}
              data-reveal-to="scale(1)"
            >
              <div className="h-[220px] overflow-hidden rounded-2xl shadow-md sm:h-[260px]">
                <ImageSpace
                  src={imageSrc}
                  label={imageLabel || title}
                  ratio="16:10 · Header Banner"
                  tone={imageTone}
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="h-full w-full"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
