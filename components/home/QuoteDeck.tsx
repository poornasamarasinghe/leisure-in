'use client';

import React, { useRef, useState } from 'react';
import type { LeisureReview } from '@/lib/supabase/reviews';

const CARD_THEMES = [
  { background: '#FFFFFF', color: '#0B221C' },
  { background: '#0B221C', color: '#F8F4EA' },
  { background: '#124C36', color: '#F8F4EA' },
  { background: '#EBE3CE', color: '#0B221C' },
] as const;

const RANKS = [
  { x: 0, y: 0, rotate: -1.6, scale: 1, z: 4 },
  { x: 22, y: 12, rotate: 4.8, scale: 0.96, z: 3 },
  { x: -18, y: 22, rotate: -5.2, scale: 0.92, z: 2 },
  { x: 30, y: 30, rotate: 7.4, scale: 0.88, z: 1 },
];

const SWIPE_THRESHOLD = 55;

function formatReviewDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return '';
  }
}

interface QuoteDeckProps {
  reviews: LeisureReview[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
}

/**
 * QuoteDeck — interactive draggable & clickable stacked card deck displaying
 * verified guest reviews fetched newest-first from `public.leisure_reviews`.
 */
export default function QuoteDeck({
  reviews,
  loading,
  error,
  onRetry,
}: QuoteDeckProps) {
  const [index, setIndex] = useState(0);
  const [drag, setDrag] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const startX = useRef(0);
  const dragRef = useRef(0);

  const count = reviews.length;
  const safeIndex = count > 0 ? index % count : 0;

  const go = (delta: number) => {
    if (count <= 1) return;
    setIndex((i) => (i + delta + count) % count);
  };

  const onPointerDown = (event: React.PointerEvent<HTMLElement>) => {
    if (event.button !== 0 || count <= 1) return;
    startX.current = event.clientX;
    dragRef.current = 0;
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (!dragging) return;
    dragRef.current = event.clientX - startX.current;
    setDrag(dragRef.current);
  };

  const onPointerUp = () => {
    if (!dragging) return;
    const distance = dragRef.current;
    setDragging(false);
    setDrag(0);
    dragRef.current = 0;
    if (distance <= -SWIPE_THRESHOLD) go(1);
    else if (distance >= SWIPE_THRESHOLD) go(-1);
  };

  if (loading) {
    return (
      <div className="flex w-full flex-col items-center px-2 sm:px-0">
        <div
          aria-busy="true"
          aria-label="Loading guest reviews"
          className="flex h-[320px] w-full max-w-[660px] animate-pulse flex-col gap-5 rounded-[24px] border border-[#E3DED3] bg-white p-6 shadow-sm sm:flex-row"
        >
          <div className="h-[130px] w-full shrink-0 rounded-[16px] bg-[#E8E2D4] sm:h-full sm:w-[36%]" />
          <div className="flex flex-1 flex-col justify-between py-2">
            <div className="space-y-3">
              <div className="h-4 w-4/5 rounded bg-[#E8E2D4]" />
              <div className="h-4 w-full rounded bg-[#E8E2D4]" />
              <div className="h-4 w-2/3 rounded bg-[#E8E2D4]" />
            </div>
            <div className="space-y-2">
              <div className="h-4 w-32 rounded bg-[#E8E2D4]" />
              <div className="h-3 w-24 rounded bg-[#E8E2D4]" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto w-full max-w-[660px] rounded-[24px] border border-[#D0141B]/25 bg-white p-6 text-center shadow-sm sm:p-8">
        <p className="text-sm font-semibold text-[#991B1B]">{error}</p>
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 inline-flex cursor-pointer items-center justify-center rounded-full bg-[#0B221C] px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#E5C158] transition-colors hover:bg-[#124C36]"
        >
          Retry Loading Reviews
        </button>
      </div>
    );
  }

  if (count === 0) {
    return (
      <div className="mx-auto w-full max-w-[660px] rounded-[24px] border border-[#E3DED3] bg-white p-8 text-center shadow-sm">
        <p className="font-display text-2xl font-medium text-[#0B221C]">
          No guest stories published yet
        </p>
        <p className="mt-2 text-sm text-[#466357]">
          Be the first traveller to share a review from your Sri Lanka journey below.
        </p>
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col items-center px-2 sm:px-0">
      <div className="relative h-[460px] w-full max-w-[660px] sm:h-[360px]" aria-live="polite">
        {reviews.map((story, i) => {
          const rank = (i - safeIndex + count) % count;
          const visible = rank < RANKS.length;
          const r = visible ? RANKS[rank] : RANKS[RANKS.length - 1];
          const top = rank === 0;
          const x = r.x + (top ? drag : 0);
          const theme = CARD_THEMES[i % CARD_THEMES.length];
          const showImage = Boolean(story.image_url && !failedImages[story.id]);
          const dateLabel = formatReviewDate(story.created_at);

          return (
            <figure
              key={story.id}
              onPointerDown={top ? onPointerDown : undefined}
              onPointerMove={top ? onPointerMove : undefined}
              onPointerUp={top ? onPointerUp : undefined}
              onPointerCancel={top ? onPointerUp : undefined}
              style={{
                position: 'absolute',
                inset: 0,
                transform: `translate(${x}px, ${r.y}px) rotate(${r.rotate}deg) scale(${r.scale})`,
                transformOrigin: '50% 80%',
                transition:
                  dragging && top
                    ? 'none'
                    : 'transform 0.7s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s ease',
                zIndex: visible ? r.z : 0,
                opacity: visible ? 1 : 0,
                background: theme.background,
                color: theme.color,
                boxShadow: top
                  ? '0 26px 55px -18px rgba(14,42,35,0.42)'
                  : '0 12px 24px -12px rgba(14,42,35,0.22)',
                cursor: top && count > 1 ? (dragging ? 'grabbing' : 'grab') : 'default',
                touchAction: top ? 'pan-y' : 'auto',
                userSelect: 'none',
                pointerEvents: top ? 'auto' : 'none',
              }}
              aria-hidden={!top}
              className="flex flex-col gap-4 overflow-hidden rounded-[24px] p-4 sm:flex-row sm:gap-6 sm:p-5"
            >
              {showImage && (
                <div className="relative h-[160px] w-full shrink-0 overflow-hidden rounded-[16px] bg-black/10 sm:h-full sm:w-[38%]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={story.image_url!}
                    alt={`Travel photo shared by ${story.name}`}
                    draggable={false}
                    loading={top ? 'eager' : 'lazy'}
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [story.id]: true }))
                    }
                    className="h-full w-full object-cover"
                  />
                </div>
              )}

              <div
                className={`flex min-w-0 flex-1 flex-col justify-between py-2 ${
                  showImage ? 'pr-2' : 'px-2 sm:px-4'
                }`}
              >
                <blockquote className="line-clamp-6 text-base font-semibold leading-snug sm:text-xl">
                  <span className="block text-3xl leading-none opacity-80">“</span>
                  {story.review}
                </blockquote>
                <figcaption className="mt-4 flex flex-col gap-0.5">
                  <span className="font-display text-base font-extrabold">{story.name}</span>
                  <span className="text-xs font-semibold opacity-75">
                    {dateLabel ? `Verified Guest · ${dateLabel}` : 'Verified Guest Review'}
                  </span>
                </figcaption>
              </div>
            </figure>
          );
        })}
      </div>

      <div className="mt-12 flex items-center gap-5 text-[#0E2A23] sm:mt-10">
        <button
          type="button"
          aria-label="Previous traveller review"
          disabled={count <= 1}
          onClick={() => go(-1)}
          className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#0E2A23]/30 bg-white transition-transform hover:scale-105 disabled:cursor-default disabled:opacity-45 disabled:hover:scale-100"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 20 20"
            fill="none"
            style={{ transform: 'scaleX(-1)' }}
          >
            <path
              d="M3 10h13M11 4.5 16.5 10 11 15.5"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <span className="min-w-[60px] text-center text-sm font-extrabold tabular-nums">
          {String(safeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
        </span>

        <button
          type="button"
          aria-label="Next traveller review"
          disabled={count <= 1}
          onClick={() => go(1)}
          className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-[#FECE04] text-[#0E2A23] shadow-sm transition-transform hover:scale-105 disabled:cursor-default disabled:opacity-45 disabled:hover:scale-100"
        >
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
            <path
              d="M3 10h13M11 4.5 16.5 10 11 15.5"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
