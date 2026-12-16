'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { DRIFT_DECOR, STAMP_SPIN } from '@/lib/motion';

const SELECTOR = '[data-spin-on-scroll],[data-drift-on-scroll]';

/**
 * ScrollEffects — drives scroll-linked decorative transforms
 * (spinning stamps and drifting decorative badges) modeled on Travel-Sample.
 */
export default function ScrollEffects() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = 0;

    const apply = () => {
      raf = 0;
      const y = window.scrollY;
      for (const el of document.querySelectorAll<HTMLElement>(SELECTOR)) {
        if (el.hasAttribute('data-spin-on-scroll')) {
          el.style.transform = `scale(${STAMP_SPIN.scaleBase + Math.min(y * STAMP_SPIN.scalePerPx, 0.14)}) rotate(${STAMP_SPIN.rotBaseDeg + y * STAMP_SPIN.rotDegPerPx}deg)`;
        } else {
          el.style.transform = `translateY(${DRIFT_DECOR.yBasePx - Math.min(y * DRIFT_DECOR.yPxPerScrollPx, 28)}px) rotate(${DRIFT_DECOR.rotBaseDeg + Math.min(y * DRIFT_DECOR.rotDegPerScrollPx, 8)}deg)`;
        }
      }
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };

    apply();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    const t1 = window.setTimeout(apply, 150);

    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.clearTimeout(t1);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pathname]);

  return null;
}
