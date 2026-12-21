'use client';

import React, { useEffect, useRef, useState } from 'react';
import CtaButton from '@/components/ui/CtaButton';
import ImageSpace from '@/components/ui/ImageSpace';
import { HERO_SCENES } from '@/data/heroScenes';

const SLIDE_INTERVAL_MS = 4500;

function HeadlineWord({ word, start }: { word: string; start: number }) {
  return (
    <span className="notranslate" translate="no" style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
      {Array.from(word).map((char, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="lil-hero-letter"
          style={{
            display: 'inline-block',
            transform: 'perspective(900px)',
            animationDelay: `${(0.1 + (start + i) * 0.018).toFixed(3)}s`,
          }}
        >
          {char}
        </span>
      ))}
    </span>
  );
}

function HeadlineText({ text, offset }: { text: string; offset: number }) {
  const parts = text.split(/(\s+)/);
  const tokens = parts.reduce<{ part: string; start: number }[]>((acc, part) => {
    const prevEnd =
      acc.length > 0
        ? acc[acc.length - 1].start +
          (/^\s+$/.test(acc[acc.length - 1].part) ? 0 : acc[acc.length - 1].part.length)
        : offset;
    acc.push({ part, start: prevEnd });
    return acc;
  }, []);

  return (
    <span aria-hidden="true">
      {tokens.map(({ part, start }, i) => {
        if (/^\s+$/.test(part)) return <React.Fragment key={i}>{part}</React.Fragment>;
        return <HeadlineWord key={i} word={part} start={start} />;
      })}
    </span>
  );
}

/**
 * Section01InteractiveHero — full-bleed cinematic Theme A hero section that
 * smoothly animates across the 4 signature Sri Lanka scenes with Ken Burns
 * zoom-pan motion, soft gradient legibility overlay, and crisp centered-left copy.
 */
export default function Section01InteractiveHero({
  embedded = false,
}: {
  /** Use compact height & rounded card frame when previewed inside /gallery */
  embedded?: boolean;
}) {
  const containerRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [inView, setInView] = useState(true);

  const sceneCount = HERO_SCENES.length;
  const active = HERO_SCENES[activeIndex % sceneCount];

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setReduced(motionQuery.matches);
    syncMotion();
    motionQuery.addEventListener('change', syncMotion);

    const node = containerRef.current;
    let obs: IntersectionObserver | null = null;
    if (node && typeof IntersectionObserver !== 'undefined') {
      obs = new IntersectionObserver(
        ([entry]) => setInView(entry.isIntersecting),
        { threshold: 0.1 },
      );
      obs.observe(node);
    }

    return () => {
      motionQuery.removeEventListener('change', syncMotion);
      obs?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (reduced || !inView || sceneCount <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % sceneCount);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [reduced, inView, sceneCount]);

  return (
    <section
      ref={containerRef}
      className={
        embedded
          ? 'relative overflow-hidden rounded-[24px] bg-[#0E2A23] text-[#FFF8EB]'
          : 'relative overflow-hidden rounded-b-[28px] bg-[#0E2A23] text-[#FFF8EB]'
      }
      style={{
        minHeight: embedded ? 'clamp(460px, 60vh, 580px)' : 'clamp(600px, 88svh, 860px)',
      }}
    >
      {/* Animated 4-image background crossfade + Ken Burns drift */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {HERO_SCENES.map((scene, i) => {
          const isActive = i === activeIndex;
          return (
            <div
              key={scene.name}
              aria-hidden={!isActive}
              style={{
                position: 'absolute',
                inset: 0,
                zIndex: isActive ? 2 : 1,
                opacity: isActive ? 1 : 0,
                transition: reduced
                  ? 'none'
                  : 'opacity 1.4s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <div
                key={isActive && !reduced ? `${scene.name}-active` : scene.name}
                className={isActive && !reduced ? 'lil-hero-kenburns h-full w-full' : 'h-full w-full'}
              >
                <ImageSpace
                  src={scene.image}
                  label={scene.slotLabel}
                  priority={i === 0}
                  loading="eager"
                  sizes="100vw"
                  ratio="16:9 · Hero Scene"
                  tone={scene.tone}
                  badgePosition="top-right"
                  className="h-full w-full"
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Passing misty emerald glow on scene change */}
      {!reduced && (
        <svg
          key={`mist-${activeIndex}`}
          aria-hidden="true"
          viewBox="0 0 800 300"
          className="lil-cloud-pass pointer-events-none absolute -top-10 right-0 z-[2] w-[110%] max-w-none opacity-0"
          style={
            {
              filter: 'blur(28px)',
              '--lil-dir': 1,
            } as React.CSSProperties
          }
        >
          <ellipse cx="420" cy="150" rx="340" ry="90" fill="#EFF8F1" fillOpacity="0.3" />
        </svg>
      )}

      {/* Rich Theme A legibility gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'linear-gradient(95deg, rgba(14, 42, 35, 0.88) 0%, rgba(14, 42, 35, 0.62) 48%, rgba(14, 42, 35, 0.24) 100%), linear-gradient(180deg, rgba(14, 42, 35, 0.55) 0%, transparent 32%, rgba(14, 42, 35, 0.84) 100%)',
        }}
      />

      {/* Foreground Hero Content */}
      <div
        className={`relative z-[3] mx-auto flex h-full w-full max-w-[1200px] flex-col justify-between px-6 sm:px-10 ${
          embedded ? 'min-h-[460px] py-10 sm:min-h-[540px] sm:py-14' : 'min-h-[600px] pt-28 pb-14 sm:min-h-[88svh] sm:pt-32 sm:pb-16'
        }`}
      >
        <div className="my-auto max-w-[740px] py-6 pr-8 sm:pr-0">
          {(() => {
            const HeroHeading = embedded ? 'h2' : 'h1';
            return (
              <HeroHeading
                aria-label="Sri Lanka, your way."
                className="font-display mb-5 font-extrabold uppercase tracking-tight text-white"
                style={{
                  fontSize: 'clamp(38px, 6.8vw, 90px)',
                  lineHeight: 1.01,
                  textShadow: '0 6px 30px rgba(14, 42, 35, 0.42)',
                }}
              >
                <HeadlineText text="SRI LANKA," offset={0} />
                <span className="block text-[#FECE04]">
                  <HeadlineText text="YOUR WAY." offset={10} />
                </span>
              </HeroHeading>
            );
          })()}

          <p className="lil-hero-copy-in mb-7 max-w-[560px] text-base leading-relaxed text-[#FFF8EB]/90 sm:text-lg">
            Private tours with your own local driver-guide, handpicked stays, and flexible
            5, 7, and 10–14 day itineraries built around your dates and pace.
          </p>

          <div className="lil-hero-cta-in flex flex-wrap items-center gap-3.5">
            <CtaButton href="/contact" tone="yellow">
              Plan My Trip
            </CtaButton>
            <CtaButton href="/tours" tone="outline">
              View Packages
            </CtaButton>
          </div>
        </div>

        {/* Bottom minimal scene progress line + active location caption */}
        <div className="flex flex-col gap-3 border-t border-white/15 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div aria-live="polite" className="min-w-0">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#FECE04]">
              {active.name}
            </span>
            <span className="hidden text-xs text-[#FFF8EB]/75 sm:inline">
              {' '}
              — {active.subtitle}
            </span>
          </div>

          <div className="flex items-center gap-2" aria-label="Featured Sri Lanka scenes">
            {HERO_SCENES.map((scene, i) => {
              const isActive = i === activeIndex;
              return (
                <button
                  key={scene.name}
                  type="button"
                  aria-label={`Show ${scene.name}`}
                  onClick={() => setActiveIndex(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-10 bg-[#FECE04]'
                      : 'w-4 bg-white/35 hover:bg-white/65'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
