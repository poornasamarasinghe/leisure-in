'use client';

import {
  CSSProperties,
  Fragment,
  HTMLAttributes,
  ReactNode,
  useEffect,
  useRef,
  useState,
} from 'react';

type TickerProps = {
  /** px per second */
  velocity: number;
  /** px per second on phone widths (< 810px) */
  phoneVelocity?: number;
  /** percentage of velocity while hovered (0 pauses, 50 halves speed) */
  hoverModifier: number;
  enableDrag?: boolean;
  ulStyle?: CSSProperties;
  children: ReactNode;
} & Omit<HTMLAttributes<HTMLDivElement>, 'children'>;

/**
 * Ticker — continuous rAF marquee with hover slowdown/pause and pointer drag,
 * modeled directly on Travel-Sample's Ticker component.
 */
export default function Ticker({
  velocity,
  phoneVelocity,
  hoverModifier,
  enableDrag = false,
  ulStyle,
  children,
  ...boxProps
}: TickerProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const ulRef = useRef<HTMLUListElement>(null);
  const [copies, setCopies] = useState(2);
  const copiesRef = useRef(2);

  useEffect(() => {
    copiesRef.current = copies;
  }, [copies]);

  useEffect(() => {
    const box = boxRef.current;
    const ul = ulRef.current;
    if (!box || !ul) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const phoneQuery =
      phoneVelocity != null ? window.matchMedia('(max-width: 809.98px)') : null;
    const speed = () => (phoneQuery?.matches ? phoneVelocity! : velocity);

    let period = 0;
    let x = 0;
    let mult = 1;
    let inView = true;
    let dragging = false;
    let dragStartX = 0;
    let dragStartOffset = 0;
    let last = performance.now();
    let lastMeasure = 0;
    let raf = 0;

    const apply = () => {
      ul.style.transform = `translate3d(${x}px, 0, 0)`;
    };

    const wrap = () => {
      if (period <= 0) return;
      while (x <= -period) x += period;
      while (x > 0) x -= period;
    };

    const measure = () => {
      const kids = ul.children;
      const per = Math.floor(kids.length / copiesRef.current);
      if (per < 1 || kids.length < per * 2) {
        period = 0;
        return;
      }
      const first = kids[0] as HTMLElement;
      const second = kids[per] as HTMLElement;
      period = second.offsetLeft - first.offsetLeft;
      for (let i = per; i < kids.length; i++) {
        kids[i].setAttribute('aria-hidden', 'true');
      }
      if (period > 0 && box.clientWidth > period * copiesRef.current) {
        setCopies(Math.ceil(box.clientWidth / period) + 1);
      }
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (now - lastMeasure > 500) {
        lastMeasure = now;
        measure();
      }
      if (period <= 0) return;
      if (!dragging && !reduced && inView) {
        x -= speed() * mult * dt;
      }
      wrap();
      apply();
    };

    measure();
    raf = requestAnimationFrame(frame);

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
      },
      { rootMargin: '80px' },
    );
    io.observe(box);

    const onResize = () => {
      measure();
      wrap();
      apply();
    };
    const onPointerEnter = () => {
      mult = hoverModifier / 100;
    };
    const onPointerLeave = () => {
      mult = 1;
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!enableDrag || (e.pointerType === 'mouse' && e.button !== 0)) return;
      dragging = true;
      dragStartX = e.clientX;
      dragStartOffset = x;
      box.setPointerCapture(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      x = dragStartOffset + (e.clientX - dragStartX);
      wrap();
      apply();
    };
    const endDrag = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      if (box.hasPointerCapture(e.pointerId)) box.releasePointerCapture(e.pointerId);
    };

    window.addEventListener('resize', onResize);
    box.addEventListener('pointerenter', onPointerEnter);
    box.addEventListener('pointerleave', onPointerLeave);
    if (enableDrag) {
      box.addEventListener('pointerdown', onPointerDown);
      box.addEventListener('pointermove', onPointerMove);
      box.addEventListener('pointerup', endDrag);
      box.addEventListener('pointercancel', endDrag);
    }

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('resize', onResize);
      box.removeEventListener('pointerenter', onPointerEnter);
      box.removeEventListener('pointerleave', onPointerLeave);
      box.removeEventListener('pointerdown', onPointerDown);
      box.removeEventListener('pointermove', onPointerMove);
      box.removeEventListener('pointerup', endDrag);
      box.removeEventListener('pointercancel', endDrag);
    };
  }, [velocity, phoneVelocity, hoverModifier, enableDrag]);

  const { style: boxStyle, ...restBoxProps } = boxProps;

  return (
    <div
      ref={boxRef}
      {...restBoxProps}
      style={{
        touchAction: enableDrag ? 'pan-y' : undefined,
        ...boxStyle,
      }}
    >
      <ul
        ref={ulRef}
        style={{
          ...ulStyle,
          opacity: '1',
          transform: 'none',
          willChange: 'transform',
        }}
      >
        {Array.from({ length: copies }, (_, i) => (
          <Fragment key={`set-${i}`}>{children}</Fragment>
        ))}
      </ul>
    </div>
  );
}
