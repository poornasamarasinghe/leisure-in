'use client';

import React, { useRef, useState } from 'react';
import ImageSpace, { ImageSpaceTone } from '@/components/ui/ImageSpace';

const STORIES: {
  slotLabel: string;
  image: string;
  objectPosition?: string;
  tone: ImageSpaceTone;
  quote: string;
  author: string;
  trip: string;
  background: string;
  color: string;
}[] = [
  {
    slotLabel: 'Guest Photo · Family at Sigiriya',
    image: '/family-sigiriya.webp',
    objectPosition: 'center 30%',
    tone: 'emerald',
    quote:
      'Having our own driver-guide meant we climbed Sigiriya early before the heat and stopped at roadside fruit stalls whenever we wished.',
    author: 'Sarah & Mark H.',
    trip: '10 to 14 Day Complete Sri Lanka',
    background: '#FFF8EB',
    color: '#0E2A23',
  },
  {
    slotLabel: 'Guest Photo · Ella Scenic Train',
    image: '/guest-train.webp',
    objectPosition: 'center 30%',
    tone: 'forest',
    quote:
      'From Kandy’s temple drums to the misty morning train into Ella, every transfer and hotel check-in felt effortless.',
    author: 'Daniel K.',
    trip: 'Tea Country Deep Dive',
    background: '#FECE04',
    color: '#0E2A23',
  },
  {
    slotLabel: 'Guest Photo · Yala Jeep Safari',
    image: '/elephants-herd.webp',
    objectPosition: 'center 35%',
    tone: 'sun',
    quote:
      'Our tracker spotted elephants and a leopard at dawn in Yala, and our WhatsApp concierge adjusted our beach pickup within minutes.',
    author: 'Elena & Tom R.',
    trip: 'Wildlife & Safari Special',
    background: '#0B7A35',
    color: '#FFF8EB',
  },
  {
    slotLabel: 'Guest Photo · Beachfront Honeymoon',
    image: '/honeymoon-arch.webp',
    objectPosition: 'center 32%',
    tone: 'ocean',
    quote:
      'Warm local hospitality from start to finish. Galle Fort’s cobbled lanes and quiet coastal mornings were unforgettable.',
    author: 'Priya & Liam D.',
    trip: 'Honeymoon Paradise Tour',
    background: '#0E2A23',
    color: '#FFF8EB',
  },
];

const RANKS = [
  { x: 0, y: 0, rotate: -1.6, scale: 1, z: 4 },
  { x: 22, y: 12, rotate: 4.8, scale: 0.96, z: 3 },
  { x: -18, y: 22, rotate: -5.2, scale: 0.92, z: 2 },
  { x: 30, y: 30, rotate: 7.4, scale: 0.88, z: 1 },
];

const SWIPE_THRESHOLD = 55;

/**
 * QuoteDeck — interactive draggable & clickable stacked card deck
 * modeled directly on Travel-Sample's QuoteDeck.tsx (using ImageSpace).
 */
export default function QuoteDeck() {
  const [index, setIndex] = useState(0);
  const [drag, setDrag] = useState(0);
  const [dragging, setDragging] = useState(false);
  const startX = useRef(0);
  const dragRef = useRef(0);

  const go = (delta: number) =>
    setIndex((i) => (i + delta + STORIES.length) % STORIES.length);

  const onPointerDown = (event: React.PointerEvent<HTMLElement>) => {
    if (event.button !== 0) return;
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

  return (
    <div className="flex w-full flex-col items-center px-2 sm:px-0">
      <div className="relative h-[460px] w-full max-w-[660px] sm:h-[360px]" aria-live="polite">
        {STORIES.map((story, i) => {
          const rank = (i - index + STORIES.length) % STORIES.length;
          const r = RANKS[rank];
          const top = rank === 0;
          const x = r.x + (top ? drag : 0);

          return (
            <figure
              key={story.author}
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
                    : 'transform 0.7s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.5s ease',
                zIndex: r.z,
                background: story.background,
                color: story.color,
                boxShadow: top
                  ? '0 26px 55px -18px rgba(14,42,35,0.42)'
                  : '0 12px 24px -12px rgba(14,42,35,0.22)',
                cursor: top ? (dragging ? 'grabbing' : 'grab') : 'default',
                touchAction: top ? 'pan-y' : 'auto',
                userSelect: 'none',
                pointerEvents: top ? 'auto' : 'none',
              }}
              aria-hidden={!top}
              className="flex flex-col gap-4 overflow-hidden rounded-[24px] p-3.5 sm:flex-row sm:gap-6"
            >
              <div className="h-[140px] w-full shrink-0 overflow-hidden rounded-[16px] sm:h-full sm:w-[38%]">
                <ImageSpace
                  src={story.image}
                  label={story.slotLabel}
                  objectPosition={story.objectPosition}
                  sizes="(max-width: 640px) 100vw, 260px"
                  ratio="3:4 · Guest Story"
                  tone={story.tone}
                  className="h-full w-full"
                />
              </div>

              <div className="flex min-w-0 flex-1 flex-col justify-between py-2 pr-2">
                <blockquote className="text-base font-semibold leading-snug sm:text-xl">
                  <span className="block text-3xl leading-none opacity-80">“</span>
                  {story.quote}
                </blockquote>
                <figcaption className="mt-4 flex flex-col gap-0.5">
                  <span className="font-display text-base font-extrabold">{story.author}</span>
                  <span className="text-xs font-semibold opacity-75">{story.trip}</span>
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
          onClick={() => go(-1)}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-[#0E2A23]/30 bg-white transition-transform hover:scale-105"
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
          {String(index + 1).padStart(2, '0')} / {String(STORIES.length).padStart(2, '0')}
        </span>

        <button
          type="button"
          aria-label="Next traveller review"
          onClick={() => go(1)}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FECE04] text-[#0E2A23] shadow-sm transition-transform hover:scale-105"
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
