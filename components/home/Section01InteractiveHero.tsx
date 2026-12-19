'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import CtaButton from '@/components/ui/CtaButton';
import ImageSpace from '@/components/ui/ImageSpace';
import { HERO_SCENES } from '@/data/heroScenes';

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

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
 * Section01InteractiveHero — interactive multi-scene Hero Image Gallery
 * modeled on Travel-Sample's Section01InteractiveHero:
 * - scroll-linked & click/swipe scene switching across 4 Sri Lanka scenes
 * - 3D perspective background ImageSpace crossfades + passing mist cloud
 * - pointer-driven 3D tilted Postcard preview ImageSpace
 * - 4 interactive destination ticket thumbnails at the bottom
 */
export default function Section01InteractiveHero({
  embedded = false,
}: {
  /** Use compact non-sticky height when previewed inside /gallery */
  embedded?: boolean;
}) {
  const heroRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const postcardRef = useRef<HTMLDivElement | null>(null);
  const postcardImageRef = useRef<HTMLDivElement | null>(null);
  const mistRef = useRef<SVGSVGElement | null>(null);
  const indexRef = useRef(0);
  const scrollGuardRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const touchRef = useRef<{ x: number; y: number } | null>(null);

  const [viewportW, setViewportW] = useState(1200);
  const [viewportH, setViewportH] = useState(860);
  const [panelH, setPanelH] = useState(0);
  const [index, setIndex] = useState(0);
  const [order, setOrder] = useState<number[]>([0]);
  const [direction, setDirection] = useState(1);
  const [reduced, setReduced] = useState(false);
  const [hoverFine, setHoverFine] = useState(false);

  const sceneCount = HERO_SCENES.length;
  const isPhone = viewportW < 810;
  const isTablet = viewportW >= 810 && viewportW < 1200;
  const isDesktopOrTablet = viewportW >= 810;
  const journey =
    !embedded &&
    !reduced &&
    !isPhone &&
    sceneCount > 1 &&
    viewportH >= 620 &&
    (panelH === 0 || panelH <= viewportH + 4);

  const activeIndex = Math.min(index, sceneCount - 1);
  const active = HERO_SCENES[activeIndex];
  const progress = sceneCount > 1 ? activeIndex / (sceneCount - 1) : 0;

  const cols = isPhone ? 2 : sceneCount;
  const gridGap = isPhone ? 8 : 12;

  const changeIndex = useCallback((next: number) => {
    const prev = indexRef.current;
    if (next === prev) return;
    indexRef.current = next;
    setIndex(next);
    setOrder((current) => [...current.filter((i) => i !== next), next]);
    setDirection(next > prev ? 1 : -1);
  }, []);

  const applyParallax = useCallback(() => {
    const { x, y } = pointerRef.current;
    const drift = sceneCount > 1 ? indexRef.current / (sceneCount - 1) : 0;
    if (postcardRef.current) {
      postcardRef.current.style.transform = `perspective(950px) translate3d(${(x * 8).toFixed(2)}px, ${(y * 8).toFixed(2)}px, 0) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 10).toFixed(2)}deg)`;
    }
    if (postcardImageRef.current) {
      postcardImageRef.current.style.transform = `translate3d(${(-x * 12).toFixed(2)}px, ${(-y * 8).toFixed(2)}px, 0)`;
    }
    if (mistRef.current) {
      mistRef.current.style.transform = `translate3d(${(drift * 60 + x * 26).toFixed(2)}px, ${(-drift * 16 + y * 16).toFixed(2)}px, 0)`;
    }
  }, [sceneCount]);

  useEffect(() => {
    const measureWidth = () =>
      setViewportW(heroRef.current?.getBoundingClientRect().width || window.innerWidth);
    const measureHeight = () => setViewportH(window.innerHeight);
    measureWidth();
    measureHeight();

    const heroObs = new ResizeObserver(measureWidth);
    if (heroRef.current) heroObs.observe(heroRef.current);

    const panelObs = new ResizeObserver(() => {
      if (panelRef.current) setPanelH(panelRef.current.offsetHeight);
    });
    if (panelRef.current) panelObs.observe(panelRef.current);

    const hoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const syncHover = () => setHoverFine(hoverQuery.matches);
    syncHover();

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setReduced(motionQuery.matches);
    syncMotion();

    const onResize = () => {
      measureWidth();
      measureHeight();
    };
    window.addEventListener('resize', onResize);
    hoverQuery.addEventListener('change', syncHover);
    motionQuery.addEventListener('change', syncMotion);

    return () => {
      window.removeEventListener('resize', onResize);
      hoverQuery.removeEventListener('change', syncHover);
      motionQuery.removeEventListener('change', syncMotion);
      heroObs.disconnect();
      panelObs.disconnect();
    };
  }, []);

  useEffect(() => {
    applyParallax();
  }, [activeIndex, applyParallax]);

  useEffect(() => {
    if (!journey) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const hero = heroRef.current;
      if (!hero || performance.now() < scrollGuardRef.current) return;
      const rect = hero.getBoundingClientRect();
      const panel = hero.querySelector<HTMLElement>('[data-lil-hero-panel]');
      const span = Math.max(1, rect.height - (panel?.offsetHeight || viewportH));
      const raw = clamp01(-rect.top / span) * (sceneCount - 1);
      const next = Math.max(0, Math.min(sceneCount - 1, Math.round(raw)));
      const current = indexRef.current;
      if (next === current || Math.abs(raw - current) < 0.6) return;
      changeIndex(next);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true, capture: true });
    window.addEventListener('resize', onScroll);

    return () => {
      window.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [journey, sceneCount, viewportH, changeIndex]);

  const selectScene = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(sceneCount - 1, next));
      changeIndex(clamped);
      const hero = heroRef.current;
      if (!journey || !hero) return;
      scrollGuardRef.current = performance.now() + 180;
      const rect = hero.getBoundingClientRect();
      const panel = hero.querySelector<HTMLElement>('[data-lil-hero-panel]');
      const span = Math.max(0, hero.offsetHeight - (panel?.offsetHeight || viewportH));
      window.scrollTo({
        top: window.scrollY + rect.top + span * (sceneCount > 1 ? clamped / (sceneCount - 1) : 0),
        behavior: 'instant' as ScrollBehavior,
      });
    },
    [changeIndex, journey, sceneCount, viewportH],
  );

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!hoverFine || !isDesktopOrTablet || reduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: (event.clientX - rect.left) / rect.width - 0.5,
      y: (event.clientY - rect.top) / rect.height - 0.5,
    };
    applyParallax();
  };

  const onPointerLeave = () => {
    if (!hoverFine || !isDesktopOrTablet || reduced) return;
    pointerRef.current = { x: 0, y: 0 };
    applyParallax();
  };

  const gradient = isPhone
    ? 'linear-gradient(180deg, rgba(14, 42, 35, 0.72) 0%, rgba(14, 42, 35, 0.42) 45%, rgba(14, 42, 35, 0.88) 100%)'
    : 'linear-gradient(90deg, rgba(14, 42, 35, 0.84) 0%, rgba(14, 42, 35, 0.56) 38%, rgba(14, 42, 35, 0.14) 72%, transparent 100%), linear-gradient(0deg, rgba(14, 42, 35, 0.82) 0%, rgba(14, 42, 35, 0.16) 28%, transparent 50%)';

  return (
    <section
      className={
        embedded
          ? 'relative overflow-hidden rounded-[24px] bg-[#0E2A23]'
          : 'relative overflow-clip rounded-b-[28px] bg-[#0E2A23]'
      }
    >
      <div
        ref={heroRef}
        data-lil-hero="true"
        style={{
          width: '100%',
          height: journey
            ? Math.round(viewportH * Math.max(2.1, 1 + (sceneCount - 1) * 0.85))
            : 'auto',
          position: 'relative',
          background: 'var(--color-ink)',
          color: 'var(--color-warm)',
        }}
      >
        <div
          ref={panelRef}
          data-lil-hero-panel=""
          onPointerMove={onPointerMove}
          onPointerLeave={onPointerLeave}
          onTouchStart={(event) => {
            if (isPhone && event.touches.length === 1) {
              touchRef.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
            }
          }}
          onTouchEnd={(event) => {
            const start = touchRef.current;
            touchRef.current = null;
            if (!start || !event.changedTouches.length) return;
            const dx = event.changedTouches[0].clientX - start.x;
            const dy = event.changedTouches[0].clientY - start.y;
            if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.5) {
              selectScene(indexRef.current + (dx < 0 ? 1 : -1));
            }
          }}
          style={{
            position: journey ? 'sticky' : 'relative',
            top: 0,
            minHeight: embedded ? 620 : isDesktopOrTablet ? viewportH : 'max(680px, 92svh)',
            height: 'auto',
            boxSizing: 'border-box',
            overflow: 'clip',
            isolation: 'isolate',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            paddingTop: embedded ? 36 : isPhone ? 104 : isTablet ? 98 : 106,
            paddingBottom: isPhone ? 20 : 24,
            gap: isPhone || isTablet ? 20 : 24,
          }}
        >
          {/* 3D Perspective Background Image Spaces */}
          <div style={{ position: 'absolute', inset: 0, zIndex: 0, overflow: 'hidden' }}>
            {HERO_SCENES.map((scene, i) => {
              const isActive = i === activeIndex;
              const rank = order.indexOf(i) + 1;
              return (
                <div
                  key={scene.name}
                  aria-hidden={!isActive}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    zIndex: rank,
                    pointerEvents: 'none',
                    overflow: 'hidden',
                    opacity: isActive ? 1 : 0,
                    transition: reduced
                      ? 'none'
                      : isActive
                        ? 'opacity 1.35s cubic-bezier(.22,1,.36,1)'
                        : 'opacity 0.22s cubic-bezier(.22,1,.36,1) 1.38s',
                    willChange: 'transform',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      inset: '-5%',
                      transformOrigin: '50% 50%',
                      backfaceVisibility: 'hidden',
                      transform: isActive
                        ? 'perspective(1600px) translateX(0px) translateZ(0px) scale(1.015) rotateX(0deg) rotateY(0deg)'
                        : `perspective(1600px) translateX(${direction * 26}px) translateZ(-55px) scale(1.11) rotateX(-2deg) rotateY(${direction * 5}deg)`,
                      transition: reduced
                        ? 'none'
                        : 'transform 1.35s cubic-bezier(.22,1,.36,1)',
                      willChange: 'transform',
                    }}
                  >
                    <ImageSpace
                      src={scene.image}
                      label={scene.slotLabel}
                      priority={i === 0}
                      sizes="100vw"
                      ratio="16:9 · Full-Bleed Hero Gallery"
                      tone={scene.tone}
                      badgePosition="top-right"
                      className="h-full w-full"
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Legibility gradient overlay */}
          <div
            aria-hidden="true"
            style={{ position: 'absolute', inset: 0, background: gradient, zIndex: 1, pointerEvents: 'none' }}
          />

          {/* Passing SVG Mist Silhouette on Scene Change (replaces cloud raster) */}
          {!reduced && (
            <svg
              key={`mist-${activeIndex}-${direction}`}
              aria-hidden="true"
              viewBox="0 0 800 300"
              className="lil-cloud-pass pointer-events-none absolute -top-12 right-0 z-[2] w-[110%] max-w-none opacity-0"
              style={
                {
                  filter: 'blur(26px)',
                  '--lil-dir': direction,
                } as React.CSSProperties
              }
            >
              <ellipse cx="420" cy="150" rx="340" ry="90" fill="#EFF8F1" fillOpacity="0.35" />
            </svg>
          )}

          <svg
            ref={mistRef}
            aria-hidden="true"
            viewBox="0 0 600 220"
            className="lil-parallax-cloud pointer-events-none absolute -bottom-16 -right-16 z-[2] w-[65%] opacity-15"
            style={{
              filter: 'blur(24px)',
              transform: `translate3d(${(progress * 60).toFixed(2)}px, ${(-progress * 16).toFixed(2)}px, 0)`,
            }}
          >
            <ellipse cx="300" cy="110" rx="260" ry="75" fill="#FECE04" fillOpacity="0.24" />
          </svg>

          {/* Center Hero Content + 3D Tilted Postcard Space */}
          <div className="relative z-[3] mx-auto flex w-full max-w-[1200px] flex-1 flex-col justify-center gap-8 px-6 md:flex-row md:items-center sm:px-10">
            <div className="min-w-0 flex-1">
              <div
                className="lil-hero-badge mb-4 inline-flex max-w-full items-center gap-2 rounded-2xl border px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#FFF8EB] backdrop-blur-md sm:rounded-full sm:tracking-[0.18em]"
                style={{
                  borderColor: 'rgba(255, 248, 235, 0.35)',
                  background: 'rgba(14, 42, 35, 0.45)',
                }}
              >
                <svg
                  aria-hidden="true"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#FECE04"
                  strokeWidth="1.8"
                  className="shrink-0"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="m15.5 8.5-2 5-5 2 2-5z" />
                </svg>
                <span className="leading-snug">Private Sri Lanka Tours · {active.tag}</span>
              </div>

              {(() => {
                const HeroHeading = embedded ? 'h2' : 'h1';
                return (
                  <HeroHeading
                    aria-label="Sri Lanka, your way."
                    className="font-display mb-4 max-w-[820px] font-extrabold uppercase tracking-tight text-white"
                    style={{
                      fontSize: 'clamp(34px, 6.4vw, 88px)',
                      lineHeight: 1.02,
                      textShadow: '0 4px 26px rgba(14, 42, 35, 0.32)',
                    }}
                  >
                    <HeadlineText text="SRI LANKA," offset={0} />
                    <span className="block text-[#FECE04]">
                      <HeadlineText text="YOUR WAY." offset={10} />
                    </span>
                  </HeroHeading>
                );
              })()}

              <p className="lil-hero-copy-in mb-6 max-w-[560px] text-base leading-relaxed text-[#FFF8EB]/90 sm:text-lg">
                Private tours with your own local driver-guide, handpicked stays, and
                flexible itineraries built around your dates and pace.
              </p>

              <div className="lil-hero-cta-in flex flex-wrap items-center gap-3">
                <CtaButton href="/contact" tone="yellow">
                  Plan My Trip
                </CtaButton>
                <CtaButton href="/tours" tone="outline">
                  View Tours
                </CtaButton>
              </div>
            </div>

            {/* Desktop 3D Tilted Postcard Image Space */}
            {isDesktopOrTablet && (
              <div
                ref={postcardRef}
                className="lil-hero-postcard relative ml-2 mr-2 hidden flex-none md:block"
                aria-hidden="true"
                style={{
                  width: isTablet ? 200 : 230,
                  transformStyle: 'preserve-3d',
                  pointerEvents: 'none',
                  transform: 'perspective(950px)',
                  willChange: 'transform',
                }}
              >
                <svg
                  width="280"
                  height="240"
                  viewBox="0 0 300 260"
                  fill="none"
                  style={{
                    position: 'absolute',
                    top: -34,
                    left: -42,
                    opacity: 0.72,
                    overflow: 'visible',
                  }}
                >
                  <path
                    d="M14 207 C-35 125 118 144 100 65 S260 -14 285 35"
                    stroke="#FFF8EB"
                    strokeWidth="1.2"
                    strokeDasharray="3 7"
                    strokeLinecap="round"
                  />
                  <circle cx="14" cy="207" r="4" fill="#FECE04" />
                  <path d="M277 29l13 7-14 6 3-6z" fill="#FECE04" />
                </svg>

                {/* Sun-yellow backing card */}
                <div
                  style={{
                    position: 'absolute',
                    inset: '6px -9px -6px 9px',
                    background: 'var(--color-accent)',
                    borderRadius: 8,
                    transform: 'rotate(6deg)',
                    opacity: 0.94,
                  }}
                />

                {/* Cream postcard frame */}
                <div
                  style={{
                    position: 'relative',
                    transform: 'perspective(900px) rotate(-3deg)',
                    padding: 10,
                    background: 'var(--color-warm)',
                    color: 'var(--color-ink)',
                    borderRadius: 8,
                    boxShadow: 'rgba(0, 0, 0, 0.3) 0px 18px 45px',
                  }}
                >
                  <div className="flex items-center justify-between px-1 pt-1 pb-2 text-[9px] font-extrabold tracking-[0.14em]">
                    <span>POSTCARD FROM</span>
                    <span>{`NO. ${String(activeIndex + 1).padStart(2, '0')}`}</span>
                  </div>

                  <div className="relative h-[142px] overflow-hidden rounded-[4px] bg-[#0E2A23]">
                    <div
                      ref={postcardImageRef}
                      className="lil-parallax absolute inset-0"
                      style={{ willChange: 'transform' }}
                    >
                      {HERO_SCENES.map((scene, i) => {
                        const isActive = i === activeIndex;
                        return (
                          <div
                            key={scene.name}
                            style={{
                              position: 'absolute',
                              inset: 0,
                              zIndex: order.indexOf(i) + 1,
                              opacity: isActive ? 1 : 0,
                              transform: `scale(${isActive ? 1 : 1.08})`,
                              transition: reduced
                                ? 'none'
                                : isActive
                                  ? 'opacity 1.05s cubic-bezier(.22,1,.36,1), transform 1.05s cubic-bezier(.22,1,.36,1)'
                                  : 'opacity 0.18s ease 1.08s, transform 1.05s cubic-bezier(.22,1,.36,1)',
                            }}
                          >
                            <ImageSpace
                              src={scene.image}
                              label={`Postcard · ${scene.name}`}
                              sizes="240px"
                              ratio="4:3"
                              tone={scene.tone}
                              compact
                              className="h-full w-full"
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 px-1 pt-3 pb-1">
                    <span className="font-display text-lg font-extrabold uppercase leading-none">
                      {active.name}
                    </span>
                    <svg
                      width="26"
                      height="26"
                      viewBox="0 0 32 32"
                      fill="none"
                      stroke="#0E2A23"
                      strokeWidth="1.2"
                    >
                      <circle cx="16" cy="16" r="14" strokeDasharray="2 2" />
                      <circle cx="16" cy="16" r="10" />
                      <path d="m20 10-2 8-8 4 4-8z" fill="#FECE04" />
                    </svg>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Interactive Scene Gallery Ticket Bar */}
          <div className="relative z-[4] mx-auto w-full max-w-[1200px] px-6 sm:px-10">
            <div
              className={
                isPhone || isTablet
                  ? 'rounded-[18px] border border-white/20 bg-[#0E2A23]/65 p-3 backdrop-blur-md'
                  : ''
              }
            >
              <div className="mb-3 flex items-end justify-between gap-4">
                <div aria-live="polite" className="lil-hero-dest-label min-w-0 flex-1">
                  <div className="mb-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#FECE04]">
                    {`GALLERY SCENE ${String(activeIndex + 1).padStart(2, '0')} / ${String(sceneCount).padStart(2, '0')}`}
                  </div>
                  <div key={activeIndex} className="lil-hero-dest-swap">
                    <div className="font-display text-xl font-extrabold uppercase text-white sm:text-3xl">
                      {active.name}
                    </div>
                    <div className="mt-0.5 text-xs text-[#FFF8EB]/80 sm:text-sm">
                      {active.subtitle}
                    </div>
                  </div>
                </div>
                {journey && (
                  <span className="hidden text-[11px] font-bold uppercase tracking-[0.16em] text-[#FFF8EB]/70 lg:inline-block">
                    Scroll or click tickets to switch scene ↓
                  </span>
                )}
              </div>

              <div
                role="group"
                aria-label="Hero image gallery scenes"
                className="grid"
                style={{
                  gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
                  gap: `${gridGap}px`,
                }}
              >
                {HERO_SCENES.map((scene, i) => {
                  const isActive = i === activeIndex;
                  return (
                    <button
                      key={scene.name}
                      type="button"
                      aria-pressed={isActive}
                      aria-label={`Preview ${scene.name}`}
                      onClick={() => selectScene(i)}
                      className={`lil-destination-ticket lil-hero-ticket-in ${
                        isActive ? 'is-active' : ''
                      }`}
                      style={{ '--step-i': String(i) } as React.CSSProperties}
                    >
                      <span className="relative w-[28%] shrink-0 overflow-hidden rounded-[8px] bg-[#0E2A23] sm:w-[34%]">
                        <ImageSpace
                          src={scene.image}
                          label={scene.name}
                          sizes="120px"
                          tone={scene.tone}
                          compact
                          className="h-full w-full"
                        />
                      </span>
                      <span
                        aria-hidden="true"
                        className="my-1.5 mx-1.5 w-px shrink-0 border-l border-dashed sm:mx-2"
                        style={{
                          borderColor: isActive
                            ? 'rgba(14, 42, 35, 0.28)'
                            : 'rgba(255, 248, 235, 0.3)',
                        }}
                      />
                      <span className="flex min-w-0 flex-1 flex-col justify-center gap-0.5 pr-1 sm:gap-1">
                        <span className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider opacity-80">
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{
                              backgroundColor: isActive ? '#0B7A35' : '#FECE04',
                            }}
                          />
                          {String(i + 1).padStart(2, '0')}
                          <span className="hidden sm:inline">
                            {isActive ? ' / Viewing' : ' / Select'}
                          </span>
                        </span>
                        <span className="font-display text-xs font-extrabold uppercase leading-tight sm:truncate sm:text-base">
                          {scene.name}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
