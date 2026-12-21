'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import TrustStrip from './TrustStrip';

interface HeroDestination {
  id: number;
  src: string;
  name: string;
  location: string;
  description: string;
}

const HERO_DESTINATIONS: HeroDestination[] = [
  {
    id: 1,
    src: '/image1.jpg',
    name: 'Sigiriya Lion Rock',
    location: 'Matale District · Cultural Triangle',
    description:
      'A 5th-century sky fortress rising 200 metres above emerald jungle plains, crowned with ancient frescoes and royal water gardens.',
  },
  {
    id: 2,
    src: '/image2.jpg',
    name: 'Gal Vihara Sanctuary',
    location: 'Polonnaruwa · North Central Province',
    description:
      "Masterwork 12th-century granite sculptures carved into a single living rock face at the heart of Sri Lanka's medieval capital.",
  },
  {
    id: 3,
    src: '/image3.jpg',
    name: 'Island Rainforest Wildlife',
    location: 'Knuckles & Sinharaja Cloud Forests',
    description:
      'Home to rare endemic reptiles, vibrant birdlife, and ancient canopy trails far from the beaten tourist path.',
  },
  {
    id: 4,
    src: '/image4.jpg',
    name: 'Polonnaruwa Vatadage',
    location: 'Sacred Quadrangle · Polonnaruwa',
    description:
      'Circular stone relic house guarded by intricately carved moonstones, guardian slabs, and serene sandstone colonnades.',
  },
  {
    id: 5,
    src: '/image5.jpg',
    name: 'River Elephants of Maha Oya',
    location: 'Pinnawala · Sabaragamuwa',
    description:
      'Gentle herds of Asian elephants gathering along palm-fringed riverbanks under warm tropical skies.',
  },
  {
    id: 6,
    src: '/image6.jpg',
    name: 'Southern Stilt Fishermen',
    location: 'Koggala & Weligama · South Coast',
    description:
      "Timeless coastal heritage where local fishermen balance above turquoise Indian Ocean swells along Sri Lanka's southern shore.",
  },
];

// Full pendulum cycle duration in ms (Right -> Left -> Right)
const CYCLE_DURATION_MS = 10000;
const MAX_ANGLE_DEG = 44;

export default function Section01InteractiveHero() {
  const [displayedInfoIndex, setDisplayedInfoIndex] = useState(0);
  const [textVisible, setTextVisible] = useState(true);

  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const displayedInfoRef = useRef(0);
  const manualOffsetRef = useRef(0);

  // Preload all 6 images on mount
  useEffect(() => {
    HERO_DESTINATIONS.forEach((d) => {
      const img = new window.Image();
      img.src = d.src;
    });
  }, []);

  const updateDestinationInfo = (index: number) => {
    if (displayedInfoRef.current === index) return;
    displayedInfoRef.current = index;
    setTextVisible(false);
    window.setTimeout(() => {
      setDisplayedInfoIndex(index);
      setTextVisible(true);
    }, 380);
  };

  // Independent requestAnimationFrame loop controlling pendulum + all 6 image layers synchronously
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      let current = 0;
      const interval = window.setInterval(() => {
        current = (current + 1) % HERO_DESTINATIONS.length;
        layerRefs.current.forEach((el, i) => {
          if (!el) return;
          el.style.opacity = i === current ? '1' : '0';
          el.style.zIndex = i === current ? '2' : '0';
          el.style.maskImage = 'none';
          el.style.webkitMaskImage = 'none';
        });
        updateDestinationInfo(current);
      }, 6000);
      return () => window.clearInterval(interval);
    }

    let rafId = 0;
    const startTime = performance.now();
    const TURNAROUND_END = Math.PI * 1.28;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const rawCycle = Math.floor(elapsed / CYCLE_DURATION_MS);
      const cycleIndex = (rawCycle + manualOffsetRef.current) % HERO_DESTINATIONS.length;
      const baseIdx =
        ((cycleIndex % HERO_DESTINATIONS.length) + HERO_DESTINATIONS.length) %
        HERO_DESTINATIONS.length;
      const nextIdx = (baseIdx + 1) % HERO_DESTINATIONS.length;

      const phase = ((elapsed % CYCLE_DURATION_MS) / CYCLE_DURATION_MS) * Math.PI * 2;
      const cosVal = Math.cos(phase);
      const angle = -MAX_ANGLE_DEG * cosVal;

      if (phase < TURNAROUND_END) {
        // Sweeping Right -> Left: baseIdx sits underneath (opacity 1), nextIdx sweeps in on top
        let sweepDeg = 90 + angle;

        if (phase > Math.PI * 0.78) {
          const cornerT = Math.min(
            1,
            (phase - Math.PI * 0.78) / (TURNAROUND_END - Math.PI * 0.78)
          );
          const eased = cornerT * cornerT * (3 - 2 * cornerT);
          const threadAtStart = 90 + -MAX_ANGLE_DEG * Math.cos(Math.PI * 0.78);
          sweepDeg = threadAtStart + eased * (202 - threadAtStart);
        }

        const startT = Math.min(1, phase / (Math.PI * 0.26));
        const startFade = startT * startT * (3 - 2 * startT);
        const mask = `conic-gradient(from 90deg at 50% 0%, black 0deg, black ${Math.max(0, sweepDeg - 14).toFixed(2)}deg, transparent ${(sweepDeg + 8).toFixed(2)}deg, transparent 360deg)`;

        layerRefs.current.forEach((el, i) => {
          if (!el) return;
          if (i === baseIdx) {
            el.style.zIndex = '1';
            el.style.opacity = '1';
            el.style.maskImage = 'none';
            el.style.webkitMaskImage = 'none';
          } else if (i === nextIdx) {
            el.style.zIndex = '2';
            el.style.opacity = startFade.toFixed(3);
            el.style.maskImage = mask;
            el.style.webkitMaskImage = mask;
          } else {
            el.style.zIndex = '0';
            el.style.opacity = '0';
            el.style.maskImage = 'none';
            el.style.webkitMaskImage = 'none';
          }
        });

        if (phase > Math.PI * 0.48 && displayedInfoRef.current !== nextIdx) {
          updateDestinationInfo(nextIdx);
        }
      } else {
        // Return swing Left -> Right: nextIdx is already 100% revealed; keep it solid with zero mask
        layerRefs.current.forEach((el, i) => {
          if (!el) return;
          if (i === nextIdx) {
            el.style.zIndex = '2';
            el.style.opacity = '1';
            el.style.maskImage = 'none';
            el.style.webkitMaskImage = 'none';
          } else {
            el.style.zIndex = '0';
            el.style.opacity = '0';
            el.style.maskImage = 'none';
            el.style.webkitMaskImage = 'none';
          }
        });
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const currentInfo = HERO_DESTINATIONS[displayedInfoIndex];

  const handleManualSelect = (targetIdx: number) => {
    const diff = targetIdx - displayedInfoRef.current;
    manualOffsetRef.current += diff;
    updateDestinationInfo(targetIdx);
  };

  return (
    <div id="home-hero">
      <section
        aria-label="Leisure In Lanka Discover Sri Lanka Hero"
        className="relative min-h-[580px] w-full overflow-hidden bg-[#0B221C] text-white sm:min-h-[660px] md:min-h-[720px] lg:min-h-[760px]"
      >
        {/* 6 Pre-mounted Image Layers controlled synchronously in RAF (zero src swaps, zero blinks) */}
        <div className="absolute inset-0" aria-hidden="true">
          {HERO_DESTINATIONS.map((dest, idx) => (
            <div
              key={dest.id}
              ref={(el) => {
                layerRefs.current[idx] = el;
              }}
              style={{
                zIndex: idx === 0 ? 1 : 0,
                opacity: idx === 0 ? 1 : 0,
              }}
              className="absolute inset-0 will-change-[opacity,mask-image]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={dest.src}
                alt={dest.name}
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover object-center"
              />
            </div>
          ))}
        </div>

        {/* Subtle editorial dark overlays for crisp text contrast without obscuring photography */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[3] bg-[#0B221C]/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[3] h-40 bg-gradient-to-b from-[#0B221C]/65 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-[62%] bg-gradient-to-t from-[#0B221C]/95 via-[#0B221C]/55 to-transparent"
        />

        {/* Hero Foreground Content */}
        <div className="relative z-10 mx-auto flex min-h-[580px] max-w-[1200px] flex-col justify-end px-5 pb-10 pt-28 sm:min-h-[660px] sm:px-8 sm:pb-16 sm:pt-36 md:min-h-[720px] md:pb-24 md:pt-44 lg:min-h-[760px]">
          <div className="grid items-end gap-7 sm:gap-10 lg:grid-cols-12">
            {/* Left: Brand Headline & Primary Actions */}
            <div className="min-w-0 lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#F7DC7E] [text-shadow:0_2px_10px_rgba(0,0,0,0.95),0_1px_3px_rgba(0,0,0,0.9)] sm:gap-2.5 sm:text-[13px] sm:tracking-[0.22em]">
                <span className="inline-block h-[1.5px] w-5 shrink-0 bg-[#F7DC7E] shadow-[0_1px_4px_rgba(0,0,0,0.8)] sm:w-7" />
                <span>Private Sri Lanka Chauffeur Tours</span>
              </div>

              <h1 className="font-display mt-3 text-[36px] font-bold leading-[1.06] tracking-tight text-white [text-shadow:0_4px_22px_rgba(0,0,0,0.95),0_2px_6px_rgba(0,0,0,0.9)] sm:mt-3.5 sm:text-[54px] sm:leading-[1.04] md:text-[66px]">
                Discover Sri Lanka
              </h1>

              <p className="mt-3 max-w-xl text-[15px] font-medium leading-relaxed text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.95),0_1px_4px_rgba(0,0,0,0.9)] sm:mt-4 sm:text-base md:text-lg">
                Private tours, coastal escapes, and airport transfers with your
                own licensed driver-guide—planned around your dates and pace.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-7 sm:gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-[#D4AF37] px-6 py-3 text-sm font-bold text-[#0B221C] shadow-lg transition-colors hover:bg-[#E5C158] no-underline sm:px-7 sm:py-3.5"
                >
                  Plan My Trip
                </Link>
                <Link
                  href="/tours"
                  className="inline-flex items-center justify-center rounded-full border-2 border-white/85 px-6 py-3 text-sm font-bold text-white [text-shadow:0_1px_6px_rgba(0,0,0,0.9)] transition-colors hover:bg-white/15 no-underline sm:px-7 sm:py-3.5"
                >
                  View Tours
                </Link>
              </div>
            </div>

            {/* Right: Synchronized Destination Information */}
            <div className="min-w-0 lg:col-span-5 lg:text-right">
              <div
                className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  textVisible
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-3 opacity-0'
                }`}
              >
                <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#F7DC7E] [text-shadow:0_2px_10px_rgba(0,0,0,0.95),0_1px_3px_rgba(0,0,0,0.9)] sm:text-xs sm:tracking-[0.2em]">
                  {currentInfo.location}
                </p>
                <h2 className="font-display mt-1 text-2xl font-bold text-white [text-shadow:0_3px_18px_rgba(0,0,0,0.95),0_1px_5px_rgba(0,0,0,0.9)] sm:mt-1.5 sm:text-3xl md:text-[36px]">
                  {currentInfo.name}
                </h2>
                <p className="mt-1.5 max-w-md text-sm font-medium leading-relaxed text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.95),0_1px_4px_rgba(0,0,0,0.9)] sm:mt-2 sm:text-[15px] lg:ml-auto">
                  {currentInfo.description}
                </p>
              </div>

              {/* Minimalist destination indicator dots */}
              <div className="mt-4 flex items-center gap-2 sm:mt-5 lg:justify-end">
                <span className="mr-2 text-xs font-bold tracking-widest text-white [text-shadow:0_1px_6px_rgba(0,0,0,0.9)]">
                  0{displayedInfoIndex + 1} / 0{HERO_DESTINATIONS.length}
                </span>
                {HERO_DESTINATIONS.map((dest, idx) => (
                  <button
                    key={dest.id}
                    type="button"
                    onClick={() => handleManualSelect(idx)}
                    aria-label={`Show ${dest.name}`}
                    className={`h-1.5 cursor-pointer rounded-full shadow-[0_1px_4px_rgba(0,0,0,0.85)] transition-all duration-300 ${
                      idx === displayedInfoIndex
                        ? 'w-6 bg-[#F7DC7E]'
                        : 'w-1.5 bg-white/60 hover:bg-white/90'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compact luxury trust highlights */}
      <TrustStrip />
    </div>
  );
}
