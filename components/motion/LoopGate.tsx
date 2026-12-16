'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

const LOOP_SELECTORS = [
  '.motion-flight-trail',
  '.motion-compass-wheel',
  '.motion-float-gentle',
  '.gallery-hanging-print-1',
  '.gallery-hanging-print-2',
  '.gallery-hanging-print-3',
  '.gallery-hanging-print-4',
  '.gallery-hanging-print-5',
  '.gallery-hanging-print-6',
].join(', ');

/**
 * LoopGate — pauses CSS keyframe loops while off-screen and runs them
 * via `.lil-loop-inview` only while visible in the viewport.
 */
export default function LoopGate() {
  const pathname = usePathname();

  useEffect(() => {
    const observed = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.classList.toggle('lil-loop-inview', entry.isIntersecting);
        }
      },
      { rootMargin: '60px' },
    );

    let timer: number | undefined;
    const scan = () => {
      for (const el of document.querySelectorAll(LOOP_SELECTORS)) {
        if (observed.has(el)) continue;
        observed.add(el);
        io.observe(el);
      }
    };

    scan();
    timer = window.setTimeout(scan, 100);
    const rescan = new MutationObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(scan, 150);
    });
    const main = document.getElementById('main');
    if (main) rescan.observe(main, { childList: true, subtree: true });

    return () => {
      window.clearTimeout(timer);
      rescan.disconnect();
      io.disconnect();
      for (const el of observed) el.classList.remove('lil-loop-inview');
    };
  }, [pathname]);

  return null;
}
