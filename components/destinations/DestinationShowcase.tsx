'use client';

import Link from 'next/link';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  DESTINATION_REGIONS,
  DESTINATIONS_DATA,
  type DestinationItem,
} from '@/data/destinations';
import ImageSpace from '@/components/ui/ImageSpace';
import CtaButton from '@/components/ui/CtaButton';

type DestinationShowcaseProps = {
  /** Show region filter pills (e.g. All, Cultural Triangle, Hill Country...) */
  showFilters?: boolean;
  /** Initial grid count limit (shows a "Show All" toggle when limited) */
  initialLimit?: number;
};

/**
 * DestinationShowcase — clean photo-first Sri Lanka destination grid.
 * Clicking any destination opens an editorial modal popup with description,
 * highlights, best time to visit, and next/prev destination navigation.
 */
export default function DestinationShowcase({
  showFilters = true,
  initialLimit,
}: DestinationShowcaseProps) {
  const [region, setRegion] = useState<(typeof DESTINATION_REGIONS)[number]>('All');
  const [showAll, setShowAll] = useState(!initialLimit);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const filtered = useMemo(() => {
    if (region === 'All') return DESTINATIONS_DATA;
    return DESTINATIONS_DATA.filter((d) => d.region === region);
  }, [region]);

  const visible = useMemo(() => {
    if (showAll || !initialLimit || region !== 'All') return filtered;
    return filtered.slice(0, initialLimit);
  }, [filtered, showAll, initialLimit, region]);

  const selectedIndex = useMemo(
    () => DESTINATIONS_DATA.findIndex((d) => d.slug === selectedSlug),
    [selectedSlug],
  );
  const selected: DestinationItem | null =
    selectedIndex >= 0 ? DESTINATIONS_DATA[selectedIndex] : null;

  useEffect(() => {
    if (!selected) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedSlug(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedSlug(
          DESTINATIONS_DATA[(selectedIndex + 1) % DESTINATIONS_DATA.length].slug,
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedSlug(
          DESTINATIONS_DATA[
            (selectedIndex - 1 + DESTINATIONS_DATA.length) % DESTINATIONS_DATA.length
          ].slug,
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selected, selectedIndex]);

  const stepSelected = (delta: -1 | 1) => {
    if (selectedIndex < 0) return;
    const nextIdx =
      (selectedIndex + delta + DESTINATIONS_DATA.length) % DESTINATIONS_DATA.length;
    setSelectedSlug(DESTINATIONS_DATA[nextIdx].slug);
  };

  return (
    <div>
      {showFilters && (
        <div
          className="mb-8 flex flex-wrap justify-center gap-2 border-b border-[#D4E8DA] pb-6"
          role="group"
          aria-label="Filter Sri Lanka destinations by region"
        >
          {DESTINATION_REGIONS.map((item) => {
            const active = region === item;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() => setRegion(item)}
                className={`rounded-full border px-4 py-2 text-xs font-extrabold uppercase tracking-wider transition-colors ${
                  active
                    ? 'border-[#0B7A35] bg-[#0B7A35] text-white'
                    : 'border-[#D4E8DA] bg-white text-[#0B7A35] hover:border-[#0B7A35]'
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      )}

      {/* Photo-first destination grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((dest) => (
          <button
            key={dest.slug}
            type="button"
            onClick={() => setSelectedSlug(dest.slug)}
            aria-label={`Read about ${dest.name}`}
            className="lil-card-hover group relative block h-[260px] w-full overflow-hidden rounded-2xl bg-[#0E2A23] text-left shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FECE04]"
          >
            <ImageSpace
              src={dest.image}
              label={`Destination · ${dest.name}`}
              objectPosition={dest.objectPosition}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
              ratio="4:3 · Destination"
              tone={dest.tone}
              legibilityFade
              badgePosition="top-right"
              className="h-full w-full"
            />
            <div className="absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-3 p-5">
              <div className="min-w-0">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#FECE04]">
                  {dest.region}
                </p>
                <h3 className="font-display mt-0.5 text-2xl font-extrabold leading-tight text-white">
                  {dest.name}
                </h3>
                <p className="mt-1 line-clamp-1 text-xs text-[#FFF8EB]/85">
                  {dest.tagline}
                </p>
              </div>
              <span
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-sm font-bold text-[#FECE04] backdrop-blur-sm transition-transform group-hover:scale-110 group-hover:bg-[#FECE04] group-hover:text-[#0E2A23]"
              >
                →
              </span>
            </div>
          </button>
        ))}
      </div>

      {initialLimit && region === 'All' && filtered.length > initialLimit && (
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            className="rounded-full border border-[#0B7A35] bg-white px-6 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#0B7A35] transition-colors hover:bg-[#0B7A35] hover:text-white"
          >
            {showAll
              ? 'Show Featured 6 Destinations'
              : `View All ${filtered.length} Destinations`}
          </button>
          <Link
            href="/destinations"
            className="rounded-full bg-[#FECE04] px-6 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#0E2A23] transition-transform hover:scale-[1.02]"
          >
            Open Destinations Guide →
          </Link>
        </div>
      )}

      {/* Destination Detail Popup Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dest-modal-title"
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0E2A23]/75 p-4 backdrop-blur-sm sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedSlug(null);
          }}
        >
          <div className="relative flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-hidden rounded-[24px] bg-white shadow-2xl">
            {/* Hero Image Banner inside popup */}
            <div className="relative h-52 w-full shrink-0 bg-[#0E2A23] sm:h-64">
              <ImageSpace
                src={selected.image}
                label={selected.name}
                objectPosition={selected.objectPosition}
                sizes="(max-width: 768px) 100vw, 672px"
                ratio="16:9 · Destination Photo"
                tone={selected.tone}
                legibilityFade
                className="h-full w-full"
              />
              <button
                ref={closeBtnRef}
                type="button"
                aria-label="Close destination details"
                onClick={() => setSelectedSlug(null)}
                className="absolute top-3.5 right-3.5 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#0E2A23]/80 text-lg font-bold text-white backdrop-blur-md transition-colors hover:bg-[#FECE04] hover:text-[#0E2A23]"
              >
                ×
              </button>
              <div className="absolute inset-x-0 bottom-0 z-20 p-5 sm:p-6">
                <span className="inline-block rounded-full bg-[#FECE04] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#0E2A23]">
                  {selected.region}
                </span>
                <h2
                  id="dest-modal-title"
                  className="font-display mt-2 text-2xl font-extrabold uppercase text-white sm:text-3xl"
                >
                  {selected.name}
                </h2>
              </div>
            </div>

            {/* Scrollable Body Content */}
            <div className="flex-1 space-y-5 overflow-y-auto overscroll-contain p-5 sm:p-7">
              <p className="text-sm font-bold text-[#0B7A35]">{selected.tagline}</p>

              <p className="text-sm leading-relaxed text-[#2D5E46] sm:text-base">
                {selected.description}
              </p>

              <div className="border-t border-[#D4E8DA] pt-4">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0B7A35]">
                  Best Time to Visit
                </p>
                <p className="mt-1 text-sm font-bold text-[#0E2A23]">
                  {selected.bestTime}
                </p>
              </div>

              <div className="border-t border-[#D4E8DA] pt-4">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0B7A35]">
                  Top Experiences Here
                </p>
                <ul className="mt-2.5 grid gap-2 text-sm text-[#0E2A23] sm:grid-cols-2">
                  {selected.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1 text-xs text-[#0B7A35]">◆</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Modal Footer Actions + Prev/Next */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#D4E8DA] bg-[#EFF8F1]/60 px-5 py-4 sm:px-7">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous destination"
                  onClick={() => stepSelected(-1)}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4E8DA] bg-white text-sm font-bold text-[#0E2A23] hover:border-[#0B7A35] hover:text-[#0B7A35]"
                >
                  ←
                </button>
                <button
                  type="button"
                  aria-label="Next destination"
                  onClick={() => stepSelected(1)}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4E8DA] bg-white text-sm font-bold text-[#0E2A23] hover:border-[#0B7A35] hover:text-[#0B7A35]"
                >
                  →
                </button>
                <span className="ml-1 text-xs font-bold text-[#2D5E46]">
                  {selectedIndex + 1} / {DESTINATIONS_DATA.length}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <CtaButton
                  href="/tours"
                  tone="green"
                  className="!min-h-[40px] !pl-4 text-xs"
                >
                  View Packages
                </CtaButton>
                <CtaButton
                  href="/contact"
                  tone="yellow"
                  className="!min-h-[40px] !pl-4 text-xs"
                >
                  Add to My Trip
                </CtaButton>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
