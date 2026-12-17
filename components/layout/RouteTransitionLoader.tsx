'use client';

import { usePathname } from 'next/navigation';
import React, { useEffect, useRef, useState } from 'react';
import LogoLoadingScreen from '@/components/ui/LogoLoadingScreen';

const MIN_VISIBLE_MS = 280;
const FADE_DURATION_MS = 180;
const SAFETY_TIMEOUT_MS = 5000;

/**
 * RouteTransitionLoader — shows the branded LogoLoadingScreen immediately when
 * navigating to another internal page via links, then fades out once the route commits.
 */
export default function RouteTransitionLoader() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [fadingOut, setFadingOut] = useState(false);
  const startedAtRef = useRef(0);
  const hideTimerRef = useRef<number | undefined>(undefined);
  const fadeTimerRef = useRef<number | undefined>(undefined);
  const safetyTimerRef = useRef<number | undefined>(undefined);

  const clearTimers = () => {
    window.clearTimeout(hideTimerRef.current);
    window.clearTimeout(fadeTimerRef.current);
    window.clearTimeout(safetyTimerRef.current);
  };

  useEffect(() => {
    if (!visible) return;
    clearTimers();

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const elapsed = performance.now() - startedAtRef.current;
    const waitMs = reduced ? 0 : Math.max(0, MIN_VISIBLE_MS - elapsed);

    fadeTimerRef.current = window.setTimeout(() => {
      setFadingOut(true);
      hideTimerRef.current = window.setTimeout(() => {
        setVisible(false);
        setFadingOut(false);
      }, reduced ? 0 : FADE_DURATION_MS);
    }, waitMs);

    return clearTimers;
    // Trigger exit transition whenever pathname commits
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    const onDocumentClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      const target = e.target as Element | null;
      const anchor = target?.closest('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.target && anchor.target !== '_self') return;
      if (anchor.hasAttribute('download')) return;

      const rawHref = anchor.getAttribute('href') || '';
      if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:')) {
        return;
      }

      let nextUrl: URL;
      try {
        nextUrl = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (nextUrl.origin !== window.location.origin) return;
      if (
        nextUrl.pathname === window.location.pathname &&
        nextUrl.search === window.location.search
      ) {
        return;
      }

      clearTimers();
      startedAtRef.current = performance.now();
      setFadingOut(false);
      setVisible(true);

      safetyTimerRef.current = window.setTimeout(() => {
        setVisible(false);
        setFadingOut(false);
      }, SAFETY_TIMEOUT_MS);
    };

    document.addEventListener('click', onDocumentClick, { capture: true });
    return () => {
      document.removeEventListener('click', onDocumentClick, { capture: true });
      clearTimers();
    };
  }, []);

  if (!visible) return null;
  return <LogoLoadingScreen fadingOut={fadingOut} />;
}
