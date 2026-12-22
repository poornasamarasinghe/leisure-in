'use client';

import React, { useEffect, useRef, useState } from 'react';

const WHATSAPP_HREF =
  'https://wa.me/94777861705?text=Hello%20Leisure%20In%20Lanka%20Tours%2C%20I%27d%20like%20to%20plan%20a%20private%20Sri%20Lanka%20tour.';
const STORAGE_KEY = 'lil_floating_wa_pos_v1';
const EDGE_MARGIN = 12;
const DRAG_THRESHOLD_PX = 6;

interface Position {
  x: number;
  y: number;
}

function clampPosition(x: number, y: number, width: number, height: number): Position {
  const maxX = Math.max(EDGE_MARGIN, window.innerWidth - width - EDGE_MARGIN);
  const maxY = Math.max(EDGE_MARGIN, window.innerHeight - height - EDGE_MARGIN);
  return {
    x: Math.min(Math.max(EDGE_MARGIN, x), maxX),
    y: Math.min(Math.max(EDGE_MARGIN, y), maxY),
  };
}

/**
 * FloatingWhatsApp — draggable, responsive floating WhatsApp concierge icon
 * usable across mouse and touch devices with clamped viewport bounds.
 */
export default function FloatingWhatsApp() {
  const linkRef = useRef<HTMLAnchorElement | null>(null);
  const [pos, setPos] = useState<Position | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [tooltipOnRight, setTooltipOnRight] = useState(false);

  const dragRef = useRef<{
    pointerId: number | null;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    moved: boolean;
  }>({
    pointerId: null,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
    moved: false,
  });

  // Restore saved coordinates cleanly if still inside current viewport bounds
  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<Position>;
        if (typeof parsed.x === 'number' && typeof parsed.y === 'number') {
          const rect = linkRef.current?.getBoundingClientRect();
          const w = rect?.width || 56;
          const h = rect?.height || 56;
          const clamped = clampPosition(parsed.x, parsed.y, w, h);
          setPos(clamped);
          setTooltipOnRight(clamped.x < window.innerWidth / 2);
        }
      }
    } catch {
      // Ignore storage errors in restricted environments
    }

    const handleResize = () => {
      setPos((prev) => {
        if (!prev) return prev;
        const rect = linkRef.current?.getBoundingClientRect();
        const w = rect?.width || 56;
        const h = rect?.height || 56;
        const clamped = clampPosition(prev.x, prev.y, w, h);
        setTooltipOnRight(clamped.x < window.innerWidth / 2);
        return clamped;
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const el = linkRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    el.setPointerCapture(e.pointerId);
    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: rect.left,
      originY: rect.top,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const state = dragRef.current;
    if (state.pointerId !== e.pointerId) return;

    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;
    if (!state.moved && Math.hypot(dx, dy) < DRAG_THRESHOLD_PX) return;

    if (!state.moved) {
      state.moved = true;
      setIsDragging(true);
    }

    const rect = linkRef.current?.getBoundingClientRect();
    const w = rect?.width || 56;
    const h = rect?.height || 56;
    const next = clampPosition(state.originX + dx, state.originY + dy, w, h);
    setPos(next);
    setTooltipOnRight(next.x < window.innerWidth / 2);
  };

  const finishDrag = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const state = dragRef.current;
    if (state.pointerId !== e.pointerId) return;

    try {
      linkRef.current?.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if capture already released
    }

    if (state.moved) {
      setPos((curr) => {
        if (curr) {
          try {
            window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(curr));
          } catch {
            // Ignore storage errors
          }
        }
        return curr;
      });
    }

    state.pointerId = null;
    setIsDragging(false);
    // Keep moved flag slightly past click event so drag release never navigates
    window.setTimeout(() => {
      dragRef.current.moved = false;
    }, 60);
  };

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (dragRef.current.moved) {
      e.preventDefault();
    }
  };

  return (
    <a
      ref={linkRef}
      href={WHATSAPP_HREF}
      target="_blank"
      rel="noopener noreferrer"
      draggable={false}
      aria-label="Chat on WhatsApp (drag to move icon)"
      title="Chat on WhatsApp · Drag to move"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={
        pos
          ? {
              left: `${pos.x}px`,
              top: `${pos.y}px`,
              right: 'auto',
              bottom: 'auto',
              touchAction: 'none',
            }
          : { touchAction: 'none' }
      }
      className={`notranslate fixed z-[55] flex h-13 w-13 select-none items-center justify-center rounded-full border border-[#D4AF37]/70 bg-gradient-to-br from-[#16A34A] via-[#118442] to-[#0B4F30] text-white shadow-[0_14px_34px_-6px_rgba(11,34,28,0.5)] transition-transform duration-200 sm:h-14 sm:w-14 ${
        pos ? '' : 'right-4 bottom-[116px] sm:right-6 sm:bottom-6'
      } ${
        isDragging
          ? 'scale-105 cursor-grabbing ring-4 ring-[#D4AF37]/35 shadow-[0_22px_45px_-8px_rgba(11,34,28,0.6)]'
          : 'cursor-grab hover:scale-105 hover:border-[#E5C158]'
      }`}
    >
      {/* Subtle outer gold pulse ring */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1 rounded-full border border-[#D4AF37]/35 opacity-60 animate-ping"
        style={{ animationDuration: '2.8s' }}
      />

      {/* Online concierge dot */}
      <span
        aria-hidden="true"
        className="absolute top-0.5 right-0.5 h-3 w-3 rounded-full border-2 border-[#061813] bg-[#E5C158]"
      />

      {/* WhatsApp official handset glyph */}
      <svg
        aria-hidden="true"
        viewBox="0 0 32 32"
        fill="currentColor"
        className="h-6.5 w-6.5 pointer-events-none sm:h-7 sm:w-7"
      >
        <path d="M16.04 3.2c-7.03 0-12.75 5.71-12.75 12.74 0 2.24.59 4.44 1.71 6.37L3.18 28.8l6.65-1.74a12.7 12.7 0 0 0 6.21 1.62h.01c7.03 0 12.75-5.72 12.75-12.75 0-3.4-1.33-6.6-3.74-9.01A12.68 12.68 0 0 0 16.04 3.2Zm7.41 18.14c-.31.88-1.82 1.68-2.51 1.78-.64.1-1.45.14-2.34-.15-.54-.17-1.23-.4-2.12-.78-3.74-1.61-6.18-5.38-6.37-5.63-.18-.25-1.52-2.02-1.52-3.86s.96-2.74 1.3-3.11c.34-.37.75-.46 1-.46h.72c.23 0 .54-.09.85.65.31.75 1.07 2.61 1.16 2.8.09.19.15.41.03.66-.12.25-.18.4-.37.62-.18.22-.39.49-.55.66-.19.18-.38.38-.16.75.22.37.98 1.61 2.1 2.61 1.44 1.28 2.66 1.68 3.03 1.87.37.18.59.15.81-.09.22-.25.93-1.08 1.18-1.46.25-.37.5-.31.84-.18.34.12 2.18 1.03 2.55 1.21.37.19.62.28.71.44.09.16.09.9-.22 1.78Z" />
      </svg>

      {/* Contextual desktop hover pill that adapts left/right side automatically */}
      <span
        aria-hidden="true"
        className={`pointer-events-none hidden whitespace-nowrap rounded-full border border-[#D4AF37]/40 bg-[#061813]/95 px-3 py-1.5 text-[11px] font-semibold tracking-wide text-[#F8F4EA] shadow-lg backdrop-blur-md transition-all duration-200 sm:block ${
          tooltipOnRight ? 'left-[calc(100%+10px)]' : 'right-[calc(100%+10px)]'
        } absolute top-1/2 -translate-y-1/2 ${
          isHovered && !isDragging ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-1'
        }`}
      >
        WhatsApp Us <span className="ml-1 text-[#E5C158]">· Drag</span>
      </span>
    </a>
  );
}
