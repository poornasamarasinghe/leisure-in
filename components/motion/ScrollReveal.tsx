'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import {
  REVEAL_DURATION_MS,
  REVEAL_EASING,
  REVEAL_LETTER_STAGGER_MS,
  REVEAL_TRIGGER_RATIO,
} from '@/lib/motion';

/**
 * ScrollReveal — rect-sweep reveal engine modeled on Travel-Sample.
 * Elements carry a baked initial state inline (opacity: 0 or <1 with scale).
 * Once they cross 92% of the viewport they animate to their settled state
 * (or `data-reveal-to`) and remain visible for the rest of the visit.
 */
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const collect = () => {
      const root = document.getElementById('main');
      if (!root) return [];

      const nodes = [...root.querySelectorAll<HTMLElement>('*')].filter((el) => {
        if (el.dataset.revealed === 'true') return false;
        const opacity = parseFloat(el.style.opacity || '1');
        const fades = opacity <= 0.01;
        const scalesIn =
          opacity > 0.01 && opacity < 1 && (el.style.transform || '').includes('scale(');
        if (!fades && !scalesIn) return false;
        if (!el.closest('[data-lil-hero]')) return true;
        return el.hasAttribute('data-lil-letter');
      });

      const groups = new Map<Element, HTMLElement[]>();
      for (const el of nodes) {
        const group = el.closest('h1, h2, h3, h4, p, a, [data-lil-group]') ?? el.parentElement ?? el;
        if (!groups.has(group)) groups.set(group, []);
        groups.get(group)!.push(el);
      }

      for (const [, els] of groups) {
        const ordered = els.sort((a, b) => {
          const pos = a.compareDocumentPosition(b);
          return pos & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
        });
        ordered.forEach((el, i) => {
          el.dataset.revealDelay = String(Math.min(i * REVEAL_LETTER_STAGGER_MS, 480));
        });
      }

      return nodes;
    };

    const reveal = (el: HTMLElement, delay: number) => {
      if (el.dataset.revealed === 'true') return;
      const previousTransition = el.style.transition;
      el.style.transition = `opacity ${REVEAL_DURATION_MS}ms ${REVEAL_EASING} ${delay}ms, transform ${REVEAL_DURATION_MS}ms ${REVEAL_EASING} ${delay}ms`;
      el.style.opacity = '1';
      el.style.transform = el.getAttribute('data-reveal-to') || 'none';
      el.dataset.revealed = 'true';
      window.setTimeout(() => {
        if (el.dataset.revealed === 'true') {
          el.style.transition = previousTransition;
        }
      }, delay + REVEAL_DURATION_MS + 80);
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      for (const el of collect()) reveal(el, 0);
      return;
    }

    let targets: HTMLElement[] = [];
    let raf = 0;
    let timer: number | undefined;

    const sweep = () => {
      raf = 0;
      const line = window.innerHeight * REVEAL_TRIGGER_RATIO;
      if (!targets.length) return;
      const remaining: HTMLElement[] = [];
      for (const el of targets) {
        const rect = el.getBoundingClientRect();
        if (rect.top < line && rect.bottom > 0) {
          reveal(el, Number(el.dataset.revealDelay || 0));
        } else {
          remaining.push(el);
        }
      }
      targets = remaining;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(sweep);
    };

    const start = () => {
      targets = collect();
      sweep();
    };

    timer = window.setTimeout(start, 60);

    const rescan = new MutationObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(start, 120);
    });
    const main = document.getElementById('main');
    if (main) rescan.observe(main, { childList: true, subtree: true });

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      window.clearTimeout(timer);
      if (raf) cancelAnimationFrame(raf);
      rescan.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  return null;
}
