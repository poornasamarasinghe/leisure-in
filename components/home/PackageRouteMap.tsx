'use client';

import Image from 'next/image';
import Link from 'next/link';
import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  MAP_PLACE_BY_ID,
  MAP_PLACES,
  MapPlace,
  PACKAGE_MAP_ROUTES,
  buildRouteLegs,
} from '@/data/sriLankaMapRouting';
import {
  MAP_VIEWBOX,
  SRI_LANKA_OUTLINE_PATH,
  SRI_LANKA_PROVINCES,
} from '@/data/sriLankaMapGeo';
import CtaButton from '@/components/ui/CtaButton';
import SectionTag from '@/components/ui/SectionTag';

interface CarPose {
  x: number;
  y: number;
  angle: number;
}

interface AnimSnapshot {
  mode: 'dwelling' | 'driving';
  legIndex: number;
  legDist: number;
  dwellElapsed: number;
}

const BASE_PX_PER_SEC = 148;
const DWELL_STOP_MS = 1350;
const DWELL_FINISH_MS = 1650;

function getLabelOffset(pos: MapPlace['labelPos']): {
  dx: number;
  dy: number;
  anchor: 'start' | 'end' | 'middle';
} {
  switch (pos) {
    case 'left':
      return { dx: -15, dy: 4, anchor: 'end' };
    case 'right':
      return { dx: 15, dy: 4, anchor: 'start' };
    case 'top':
      return { dx: 0, dy: -17, anchor: 'middle' };
    case 'bottom':
      return { dx: 0, dy: 23, anchor: 'middle' };
  }
}

export default function PackageRouteMap() {
  const [activeRouteIndex, setActiveRouteIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const [legLengths, setLegLengths] = useState<number[]>([]);
  const [currentLegIndex, setCurrentLegIndex] = useState(0);
  const [currentLegProgressPx, setCurrentLegProgressPx] = useState(0);
  const [activeStopIndex, setActiveStopIndex] = useState(0);
  const [carPose, setCarPose] = useState<CarPose | null>(null);
  const [visitedIds, setVisitedIds] = useState<Set<string>>(() => new Set(['colombo']));
  const [hoveredPlaceId, setHoveredPlaceId] = useState<string | null>(null);
  const [previewPlaceId, setPreviewPlaceId] = useState<string | null>(null);

  const sectionRef = useRef<HTMLElement | null>(null);
  const legPathRefs = useRef<Array<SVGPathElement | null>>([]);
  const animRef = useRef<AnimSnapshot>({
    mode: 'dwelling',
    legIndex: 0,
    legDist: 0,
    dwellElapsed: 0,
  });

  const activePackage = PACKAGE_MAP_ROUTES[activeRouteIndex] ?? PACKAGE_MAP_ROUTES[0];
  const selectedIds = activePackage.placeIds;

  const legs = useMemo(() => buildRouteLegs(selectedIds), [selectedIds]);
  const totalKm = useMemo(
    () => legs.reduce((sum, leg) => sum + leg.approxKm, 0),
    [legs]
  );

  // Preserve the first visit order (so round-trip returns to Colombo show badge "1")
  const selectedOrderMap = useMemo(() => {
    const map = new Map<string, number>();
    selectedIds.forEach((id, idx) => {
      if (!map.has(id)) {
        map.set(id, idx + 1);
      }
    });
    return map;
  }, [selectedIds]);

  const sampleCarPose = useCallback(
    (legIdx: number, distPx: number, lengths: number[]): CarPose | null => {
      if (legs.length === 0) return null;
      const clampedIdx = Math.max(0, Math.min(legs.length - 1, legIdx));
      const len = lengths[clampedIdx] || 0;
      const pathEl = legPathRefs.current[clampedIdx];
      if (!pathEl || len <= 0) {
        const fallback = MAP_PLACE_BY_ID[selectedIds[clampedIdx]];
        return fallback ? { x: fallback.x, y: fallback.y, angle: 0 } : null;
      }
      const d = Math.max(0, Math.min(len, distPx));
      const pt = pathEl.getPointAtLength(d);
      const p1 = pathEl.getPointAtLength(Math.max(0, d - 2.5));
      const p2 = pathEl.getPointAtLength(Math.min(len, d + 2.5));
      const angle = (Math.atan2(p2.y - p1.y, p2.x - p1.x) * 180) / Math.PI;
      return { x: pt.x, y: pt.y, angle };
    },
    [legs.length, selectedIds]
  );

  const jumpToStop = useCallback(
    (rawStopIdx: number) => {
      if (legs.length === 0 || selectedIds.length === 0) return;
      const stopIdx = Math.max(0, Math.min(selectedIds.length - 1, rawStopIdx));
      const atFinal = stopIdx >= selectedIds.length - 1;
      const nextLegIdx = atFinal ? legs.length - 1 : stopIdx;
      const nextDist = atFinal ? legLengths[nextLegIdx] || 0 : 0;

      animRef.current = {
        mode: 'dwelling',
        legIndex: nextLegIdx,
        legDist: nextDist,
        dwellElapsed: 0,
      };
      setPreviewPlaceId(null);
      setCurrentLegIndex(nextLegIdx);
      setCurrentLegProgressPx(nextDist);
      setActiveStopIndex(stopIdx);
      setVisitedIds(new Set(selectedIds.slice(0, stopIdx + 1)));
      setCarPose(sampleCarPose(nextLegIdx, nextDist, legLengths));
    },
    [legLengths, legs.length, sampleCarPose, selectedIds]
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    legPathRefs.current = legPathRefs.current.slice(0, legs.length);
    const measured = legs.map((_, idx) => {
      const el = legPathRefs.current[idx];
      return el ? el.getTotalLength() : 0;
    });
    setLegLengths(measured);
    setPreviewPlaceId(null);

    if (reducedMotion && legs.length > 0) {
      const lastIdx = legs.length - 1;
      const lastLen = measured[lastIdx] || 0;
      setCurrentLegIndex(lastIdx);
      setCurrentLegProgressPx(lastLen);
      setActiveStopIndex(selectedIds.length - 1);
      setVisitedIds(new Set(selectedIds));
      setCarPose(sampleCarPose(lastIdx, lastLen, measured));
      return;
    }

    animRef.current = {
      mode: 'dwelling',
      legIndex: 0,
      legDist: 0,
      dwellElapsed: 0,
    };
    setCurrentLegIndex(0);
    setCurrentLegProgressPx(0);
    setActiveStopIndex(0);
    setVisitedIds(new Set(selectedIds[0] ? [selectedIds[0]] : []));
    setCarPose(sampleCarPose(0, 0, measured));
  }, [legs, selectedIds, reducedMotion, sampleCarPose]);

  useEffect(() => {
    if (
      reducedMotion ||
      isPaused ||
      !isVisible ||
      legs.length === 0 ||
      legLengths.length === 0
    ) {
      return;
    }

    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dtSec = Math.min(0.08, (now - lastTs) / 1000);
      lastTs = now;
      const state = animRef.current;

      if (state.mode === 'dwelling') {
        const atFinalStop =
          state.legIndex >= legs.length - 1 &&
          state.legDist >= (legLengths[legs.length - 1] || 0) - 0.5;
        const limitMs = atFinalStop ? DWELL_FINISH_MS : DWELL_STOP_MS;
        state.dwellElapsed += dtSec * 1000;

        if (state.dwellElapsed >= limitMs) {
          if (atFinalStop) {
            state.legIndex = 0;
            state.legDist = 0;
            state.dwellElapsed = 0;
            state.mode = 'dwelling';
            setCurrentLegIndex(0);
            setCurrentLegProgressPx(0);
            setActiveStopIndex(0);
            setVisitedIds(new Set(selectedIds[0] ? [selectedIds[0]] : []));
            setCarPose(sampleCarPose(0, 0, legLengths));
          } else {
            state.mode = 'driving';
          }
        }
      } else {
        const legLen = legLengths[state.legIndex] || 0;
        state.legDist += BASE_PX_PER_SEC * dtSec;

        if (state.legDist >= legLen) {
          const arrivedStopIdx = state.legIndex + 1;
          const arrivedPlaceId = selectedIds[arrivedStopIdx];

          setVisitedIds((prev) => {
            const next = new Set(prev);
            if (arrivedPlaceId) next.add(arrivedPlaceId);
            return next;
          });
          setActiveStopIndex(arrivedStopIdx);

          if (arrivedStopIdx >= selectedIds.length - 1) {
            state.legDist = legLen;
            state.dwellElapsed = 0;
            state.mode = 'dwelling';
            setCurrentLegIndex(state.legIndex);
            setCurrentLegProgressPx(legLen);
            setCarPose(sampleCarPose(state.legIndex, legLen, legLengths));
          } else {
            state.legIndex = arrivedStopIdx;
            state.legDist = 0;
            state.dwellElapsed = 0;
            state.mode = 'dwelling';
            setCurrentLegIndex(state.legIndex);
            setCurrentLegProgressPx(0);
            setCarPose(sampleCarPose(state.legIndex, 0, legLengths));
          }
        } else {
          setCurrentLegIndex(state.legIndex);
          setCurrentLegProgressPx(state.legDist);
          setCarPose(sampleCarPose(state.legIndex, state.legDist, legLengths));
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion, isPaused, isVisible, legs.length, legLengths, selectedIds, sampleCarPose]);

  const activePlaceId = selectedIds[activeStopIndex] ?? selectedIds[0];
  const activePlace = activePlaceId ? MAP_PLACE_BY_ID[activePlaceId] : null;
  const spotlightPlaceId = previewPlaceId ?? activePlaceId;
  const spotlightPlace = spotlightPlaceId ? MAP_PLACE_BY_ID[spotlightPlaceId] : activePlace;
  const isCustomPreview = Boolean(previewPlaceId && !selectedOrderMap.has(previewPlaceId));
  const uniqueStopIds = useMemo(() => Array.from(selectedOrderMap.keys()), [selectedOrderMap]);

  // Overall route completion fraction (0..1)
  const totalPathPx = useMemo(
    () => legLengths.reduce((sum, l) => sum + l, 0),
    [legLengths]
  );
  const traveledPathPx = useMemo(() => {
    let sum = 0;
    for (let i = 0; i < currentLegIndex; i++) {
      sum += legLengths[i] || 0;
    }
    sum += currentLegProgressPx;
    return sum;
  }, [currentLegIndex, currentLegProgressPx, legLengths]);
  const routePercent = totalPathPx > 0 ? Math.min(100, Math.round((traveledPathPx / totalPathPx) * 100)) : 0;

  const handlePinClick = (placeId: string) => {
    const firstIdx = selectedIds.indexOf(placeId);
    if (firstIdx !== -1) {
      // If already on stop 0 (Colombo) and user clicks Colombo again on a round-trip, toggle return leg if present
      const lastIdx = selectedIds.lastIndexOf(placeId);
      const targetIdx =
        activeStopIndex === firstIdx && lastIdx > firstIdx ? lastIdx : firstIdx;
      jumpToStop(targetIdx);
      return;
    }
    setPreviewPlaceId((prev) => (prev === placeId ? null : placeId));
  };

  return (
    <section
      ref={sectionRef}
      id="package-routes"
      className="relative overflow-hidden border-y border-[#D4AF37]/25 bg-[#F4F0E6] py-10 sm:py-14"
      style={{
        backgroundImage:
          'radial-gradient(circle at 78% 45%, rgba(212, 175, 55, 0.16) 0%, rgba(212, 175, 55, 0) 52%), radial-gradient(circle at 14% 78%, rgba(18, 76, 54, 0.09) 0%, rgba(18, 76, 54, 0) 48%), linear-gradient(180deg, #F8F5EE 0%, #EFEAE0 100%)',
      }}
    >
      {/* Subtle architectural cartographic grid + meridian rings */}
      <div
        aria-hidden="true"
        className="lil-placeholder-grid-light pointer-events-none absolute inset-0 opacity-60"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 800 800"
        fill="none"
        className="pointer-events-none absolute -right-32 top-1/2 h-[640px] w-[640px] -translate-y-1/2 text-[#D4AF37]/20 sm:h-[760px] sm:w-[760px]"
      >
        <circle cx="400" cy="400" r="320" stroke="currentColor" strokeWidth="1" />
        <circle cx="400" cy="400" r="230" stroke="currentColor" strokeWidth="0.8" strokeDasharray="5 9" />
        <path d="M400 40V760M40 400H760" stroke="currentColor" strokeWidth="0.75" />
      </svg>

      <div className="relative z-10 mx-auto grid max-w-[1200px] items-center gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        {/* Left: Package Tabs & Interactive Stop Trail */}
        <div className="min-w-0 space-y-5 lg:col-span-6">
          <SectionTag label="Interactive Island Atlas" />
          <h2 className="font-display text-3xl font-medium tracking-tight text-[#0B221C] sm:text-4xl md:text-5xl">
            Trace where each{' '}
            <span className="italic text-[#124C36]">journey leads</span>
          </h2>
          <p className="max-w-lg text-sm leading-relaxed text-[#466357] sm:text-base">
            Switch between routes or click any destination pin on the atlas—from
            ancient rock citadels and misty tea hills to wildlife safaris and southern
            beaches.
          </p>

          {/* 3 Package Tabs */}
          <div
            role="tablist"
            aria-label="Select Sri Lanka tour package route"
            className="flex flex-wrap gap-2"
          >
            {PACKAGE_MAP_ROUTES.map((pkg, idx) => {
              const isSelected = idx === activeRouteIndex;
              return (
                <button
                  key={pkg.slug}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveRouteIndex(idx)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-all sm:text-[13px] ${
                    isSelected
                      ? 'bg-[#0B221C] text-[#E5C158] shadow-sm ring-1 ring-[#D4AF37]/40'
                      : 'border border-[#E3DED3] bg-white text-[#0B221C] hover:border-[#D4AF37]'
                  }`}
                >
                  {pkg.label}
                </button>
              );
            })}
          </div>

          {/* Open Route Info & Clickable Stop Trail */}
          <div className="space-y-3.5 border-t border-[#E3DED3] pt-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="font-display text-xl font-semibold text-[#0B221C]">
                  {activePackage.duration}
                </p>
                <p className="text-xs text-[#466357] sm:text-sm">
                  {activePackage.highlights}
                </p>
              </div>
              <span className="shrink-0 rounded-full border border-[#D4AF37]/40 bg-[#F9F6EE] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8F6F22]">
                ~{totalKm} km circuit
              </span>
            </div>

            {/* Interactive Stop Pills — clicking jumps the map directly to that stop */}
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className="mr-1 font-semibold uppercase tracking-wider text-[#8F6F22]">
                {activePlace ? `Now at ${activePlace.name}:` : 'Stops:'}
              </span>
              {uniqueStopIds.map((id, idx) => {
                const place = MAP_PLACE_BY_ID[id];
                if (!place) return null;
                const isCurrent = activePlaceId === id && !isCustomPreview;
                const isDone = visitedIds.has(id);
                return (
                  <React.Fragment key={id}>
                    <button
                      type="button"
                      onClick={() => handlePinClick(id)}
                      onMouseEnter={() => setHoveredPlaceId(id)}
                      onMouseLeave={() => setHoveredPlaceId(null)}
                      className={`cursor-pointer rounded-full px-2.5 py-1 font-medium transition-all ${
                        isCurrent
                          ? 'bg-[#0B221C] text-[#E5C158] font-semibold shadow-sm ring-1 ring-[#D4AF37]'
                          : isDone
                          ? 'bg-[#E6E0D2] text-[#0B221C] hover:bg-[#D4AF37]/30'
                          : 'bg-white/60 text-[#466357] hover:bg-white hover:text-[#0B221C]'
                      }`}
                    >
                      {place.name}
                    </button>
                    {idx < uniqueStopIds.length - 1 && (
                      <span aria-hidden="true" className="text-[#8F6F22]/45">
                        →
                      </span>
                    )}
                  </React.Fragment>
                );
              })}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <CtaButton href={`/tours/${activePackage.slug}`} tone="green">
                View {activePackage.label}
              </CtaButton>
              <Link
                href="/contact"
                className="text-xs font-semibold uppercase tracking-[0.16em] text-[#124C36] underline-offset-4 hover:underline"
              >
                Customize This Route →
              </Link>
            </div>
          </div>
        </div>

        {/* Right: Interactive Luxury Expedition Atlas Map */}
        <div className="relative min-w-0 flex justify-center lg:col-span-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 m-auto h-[88%] w-[88%] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.2)_0%,rgba(18,76,54,0.1)_48%,transparent_72%)] blur-2xl"
          />

          <div className="relative w-full max-w-[355px] overflow-hidden rounded-[26px] border border-[#D4AF37]/40 bg-gradient-to-br from-[#051713] via-[#09271F] to-[#04110E] shadow-[0_28px_68px_-14px_rgba(11,34,28,0.42)] select-none sm:max-w-[405px] lg:max-w-[435px]">
            {/* Inner subtle champagne brass hairline border */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2 z-10 rounded-[18px] border border-[#D4AF37]/15"
            />

            <div className="relative aspect-[7/10] w-full">
              <svg
                viewBox={`0 0 ${MAP_VIEWBOX.width} ${MAP_VIEWBOX.height}`}
                className="block h-full w-full"
                preserveAspectRatio="xMidYMid meet"
                aria-label={`Interactive animated Sri Lanka atlas for ${activePackage.label}`}
              >
              <defs>
                <radialGradient id="lilOceanGlow" cx="48%" cy="54%" r="55%">
                  <stop offset="0%" stopColor="#124C36" stopOpacity="0.45" />
                  <stop offset="65%" stopColor="#071F18" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#04110E" stopOpacity="0" />
                </radialGradient>

                <linearGradient id="lilMapLand" x1="15%" y1="0%" x2="85%" y2="100%">
                  <stop offset="0%" stopColor="#1A5C40" />
                  <stop offset="52%" stopColor="#114430" />
                  <stop offset="100%" stopColor="#0B3123" />
                </linearGradient>

                <radialGradient id="lilHighlandGlow" cx="54%" cy="67%" r="25%">
                  <stop offset="0%" stopColor="#E5C158" stopOpacity="0.2" />
                  <stop offset="45%" stopColor="#34D399" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
                </radialGradient>

                <linearGradient id="lilRouteGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFF3C4" />
                  <stop offset="50%" stopColor="#E5C158" />
                  <stop offset="100%" stopColor="#34D399" />
                </linearGradient>

                <linearGradient id="lilHeadlight" x1="0%" y1="50%" x2="100%" y2="50%">
                  <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#FEF08A" stopOpacity="0" />
                </linearGradient>

                <filter id="lilMapShadow" x="-40%" y="-40%" width="180%" height="180%">
                  <feDropShadow dx="0" dy="3" stdDeviation="3.5" floodColor="#000" floodOpacity="0.6" />
                </filter>

                <filter id="lilGoldGlow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="3.2" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Subtle ocean radial atmosphere */}
              <rect width="700" height="1000" fill="url(#lilOceanGlow)" />

              {/* Champagne-gold cartographic graticule */}
              <g stroke="#D4AF37" strokeOpacity="0.1" strokeWidth="1" strokeDasharray="3 8">
                {[180, 340, 500, 660, 820].map((y) => (
                  <line key={`lat-${y}`} x1="25" y1={y} x2="675" y2={y} />
                ))}
                {[140, 280, 420, 560].map((x) => (
                  <line key={`lng-${x}`} x1={x} y1="30" x2={x} y2="970" />
                ))}
              </g>

              {/* Subtle cartographic coordinate ticks */}
              <g fill="#D4AF37" fillOpacity="0.32" fontSize="10" fontWeight="600" letterSpacing="1.5">
                <text x="34" y="335">8°N</text>
                <text x="34" y="655">7°N</text>
                <text x="285" y="44">80°E</text>
                <text x="425" y="44">81°E</text>
              </g>

              {/* Refined 8-point Nautical Compass Rose */}
              <g transform="translate(88, 92)" opacity="0.72">
                <circle r="31" fill="none" stroke="#D4AF37" strokeOpacity="0.28" strokeWidth="1" />
                <circle r="23" fill="none" stroke="#D4AF37" strokeOpacity="0.18" strokeWidth="0.8" strokeDasharray="2 3" />
                <polygon points="0,-24 4.5,-5 0,-9 -4.5,-5" fill="#E5C158" />
                <polygon points="0,24 4.5,5 0,9 -4.5,5" fill="#4B6B5F" />
                <polygon points="24,0 5,4.5 9,0 5,-4.5" fill="#4B6B5F" />
                <polygon points="-24,0 -5,4.5 -9,0 -5,-4.5" fill="#4B6B5F" />
                <circle r="2.5" fill="#E5C158" />
                <text
                  x="0"
                  y="-34"
                  textAnchor="middle"
                  fill="#E5C158"
                  fontSize="11"
                  fontWeight="700"
                  letterSpacing="1.5"
                >
                  N
                </text>
              </g>

              {/* Layered bathymetry ripples & coastal outline */}
              <path
                d={SRI_LANKA_OUTLINE_PATH}
                fill="none"
                stroke="#34D399"
                strokeOpacity="0.06"
                strokeWidth="30"
                strokeLinejoin="round"
              />
              <path
                d={SRI_LANKA_OUTLINE_PATH}
                fill="none"
                stroke="#6EE7B7"
                strokeOpacity="0.13"
                strokeWidth="15"
                strokeLinejoin="round"
              />
              <path
                d={SRI_LANKA_OUTLINE_PATH}
                fill="url(#lilMapLand)"
                stroke="#D4AF37"
                strokeOpacity="0.58"
                strokeWidth="1.9"
                strokeLinejoin="round"
              />
              <g>
                {SRI_LANKA_PROVINCES.map((prov) => (
                  <path
                    key={prov.name}
                    d={prov.path}
                    fill="transparent"
                    stroke="#E5C158"
                    strokeOpacity="0.14"
                    strokeWidth="0.9"
                    strokeLinejoin="round"
                  />
                ))}
              </g>
              <path d={SRI_LANKA_OUTLINE_PATH} fill="url(#lilHighlandGlow)" pointerEvents="none" />

              {/* Full dashed planned corridor */}
              <g>
                {legs.map((leg, idx) => (
                  <path
                    key={`base-${activePackage.slug}-${idx}`}
                    ref={(el) => {
                      legPathRefs.current[idx] = el;
                    }}
                    d={leg.pathD}
                    fill="none"
                    stroke="#E5C158"
                    strokeOpacity="0.25"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeDasharray="5 8"
                  />
                ))}
              </g>

              {/* Flowing directional energy shimmer along the current active leg */}
              {legs[currentLegIndex] && (
                <path
                  d={legs[currentLegIndex].pathD}
                  fill="none"
                  stroke="#FFF3C4"
                  strokeOpacity="0.48"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeDasharray="7 11"
                  className="lil-map-route-flow"
                  pointerEvents="none"
                />
              )}

              {/* Animated illuminated traveled ribbon */}
              <g>
                {legs.map((leg, idx) => {
                  const len = legLengths[idx] || 0;
                  let dashOffset = len;
                  if (idx < currentLegIndex) {
                    dashOffset = 0;
                  } else if (idx === currentLegIndex) {
                    dashOffset = Math.max(0, len - currentLegProgressPx);
                  }
                  const isLegVisible = idx <= currentLegIndex && len > 0;
                  return (
                    <path
                      key={`traveled-${activePackage.slug}-${idx}`}
                      d={leg.pathD}
                      fill="none"
                      stroke="url(#lilRouteGrad)"
                      strokeWidth="5.2"
                      strokeLinecap="round"
                      strokeDasharray={len || 1}
                      strokeDashoffset={isLegVisible ? dashOffset : len || 1}
                      filter="url(#lilGoldGlow)"
                      style={{ opacity: isLegVisible ? 1 : 0 }}
                    />
                  );
                })}
              </g>

              {/* Interactive Destination Pins & Discovery Extension Markers */}
              <g>
                {MAP_PLACES.map((place) => {
                  const order = selectedOrderMap.get(place.id);
                  const isSelected = order !== undefined;
                  const isActive = activePlaceId === place.id && !isCustomPreview;
                  const isPreviewing = previewPlaceId === place.id;
                  const isHovered = hoveredPlaceId === place.id;
                  const isVisited = visitedIds.has(place.id);
                  const label = getLabelOffset(place.labelPos);
                  const showLabel = isSelected || isHovered || isPreviewing;

                  return (
                    <g
                      key={place.id}
                      transform={`translate(${place.x}, ${place.y})`}
                      role="button"
                      tabIndex={0}
                      aria-label={
                        isSelected
                          ? `Jump route map to ${place.name}`
                          : `Preview ${place.name} destination`
                      }
                      onClick={() => handlePinClick(place.id)}
                      onMouseEnter={() => setHoveredPlaceId(place.id)}
                      onMouseLeave={() => setHoveredPlaceId(null)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handlePinClick(place.id);
                        }
                      }}
                      className="cursor-pointer outline-none"
                    >
                      {/* Generous invisible tap target for mobile */}
                      <circle r="20" fill="transparent" />

                      {(isActive || isPreviewing) && (
                        <>
                          <circle
                            r="18"
                            fill="none"
                            stroke="#E5C158"
                            strokeWidth="2.2"
                            className="lil-map-pulse-ring"
                          />
                          <circle r="13.5" fill="#E5C158" fillOpacity="0.24" />
                        </>
                      )}

                      {isSelected ? (
                        <g
                          filter="url(#lilMapShadow)"
                          transform={isHovered && !isActive ? 'scale(1.16)' : undefined}
                        >
                          <circle
                            r={isActive ? 12.5 : 10}
                            fill={
                              isActive
                                ? '#E5C158'
                                : isVisited
                                ? '#10B981'
                                : '#062018'
                            }
                            stroke={
                              isActive
                                ? '#FFFBEB'
                                : isHovered
                                ? '#FDE68A'
                                : isVisited
                                ? '#A7F3D0'
                                : '#E5C158'
                            }
                            strokeWidth="2.2"
                          />
                          <text
                            y="3.6"
                            textAnchor="middle"
                            fill={isActive || isVisited ? '#06131F' : '#FEF3C7'}
                            fontSize="10.5"
                            fontWeight="800"
                          >
                            {order}
                          </text>
                        </g>
                      ) : (
                        <g transform={isHovered || isPreviewing ? 'scale(1.3)' : undefined}>
                          <circle
                            r="6.5"
                            fill={isPreviewing ? '#E5C158' : '#0B2E24'}
                            stroke="#E5C158"
                            strokeOpacity={isHovered || isPreviewing ? 0.95 : 0.45}
                            strokeWidth="1.4"
                          />
                          <circle
                            r="2.2"
                            fill={isPreviewing ? '#0B221C' : '#E5C158'}
                            fillOpacity={isHovered || isPreviewing ? 1 : 0.75}
                          />
                        </g>
                      )}

                      {showLabel && (
                        <g transform={`translate(${label.dx}, ${label.dy})`} pointerEvents="none">
                          <text
                            textAnchor={label.anchor}
                            fontSize="12.5"
                            fontWeight="700"
                            fill="#04120D"
                            stroke="#04120D"
                            strokeWidth="4.2"
                            strokeLinejoin="round"
                            opacity="0.94"
                          >
                            {place.name}
                          </text>
                          <text
                            textAnchor={label.anchor}
                            fontSize="12.5"
                            fontWeight="700"
                            fill={isActive || isPreviewing || isHovered ? '#E5C158' : '#F8FAFC'}
                          >
                            {place.name}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}
              </g>

              {/* Champagne-Gold & Obsidian Luxury Tour Cruiser */}
              {carPose && (
                <g
                  transform={`translate(${carPose.x}, ${carPose.y}) rotate(${carPose.angle})`}
                  filter="url(#lilMapShadow)"
                  style={{ pointerEvents: 'none' }}
                >
                  <polygon
                    points="15,-5 62,-19 62,19 15,5"
                    fill="url(#lilHeadlight)"
                    opacity="0.92"
                  />
                  <rect x="-15" y="-9.5" width="31" height="19" rx="6" fill="#000" fillOpacity="0.45" />
                  <rect x="-11" y="-10" width="7" height="2.4" rx="1" fill="#0F172A" />
                  <rect x="4" y="-10" width="7" height="2.4" rx="1" fill="#0F172A" />
                  <rect x="-11" y="7.6" width="7" height="2.4" rx="1" fill="#0F172A" />
                  <rect x="4" y="7.6" width="7" height="2.4" rx="1" fill="#0F172A" />
                  <rect
                    x="-14"
                    y="-8"
                    width="29"
                    height="16"
                    rx="5"
                    fill="#E5C158"
                    stroke="#FFFBEB"
                    strokeWidth="1.2"
                  />
                  <rect x="4" y="-5" width="8" height="10" rx="2" fill="#C89F32" />
                  <path d="M1,-6.2 L7.2,-5 L7.2,5 L1,6.2 Z" fill="#0B221C" opacity="0.92" />
                  <rect x="-9" y="-5.5" width="9.5" height="11" rx="2.5" fill="#FBF5DF" />
                  <circle cx="14" cy="-4.8" r="1.5" fill="#FEF08A" />
                  <circle cx="14" cy="4.8" r="1.5" fill="#FEF08A" />
                  <circle cx="-13.6" cy="-5" r="1.2" fill="#EF4444" />
                  <circle cx="-13.6" cy="5" r="1.2" fill="#EF4444" />
                </g>
              )}
            </svg>

            {/* Interactive Destination Spotlight Card in Bay of Bengal open water */}
            {spotlightPlace && (
              <div className="lil-map-postcard pointer-events-auto absolute top-3 right-3 z-20 w-[124px] overflow-hidden rounded-2xl border border-[#D4AF37]/50 bg-[#061813]/92 p-1.5 shadow-[0_18px_40px_rgba(0,0,0,0.6)] backdrop-blur-md sm:top-4 sm:right-4 sm:w-[168px]">
                <div className="relative h-[74px] w-full overflow-hidden rounded-xl bg-[#0B2E24] sm:h-[100px]">
                  {MAP_PLACES.map((place) => {
                    const isCurrent = place.id === spotlightPlace.id;
                    return (
                      <Image
                        key={place.id}
                        src={place.image}
                        alt={place.name}
                        fill
                        sizes="170px"
                        loading="eager"
                        className={`object-cover transition-opacity duration-300 ${
                          isCurrent ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                    );
                  })}
                  <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#051410]/90 via-[#051410]/20 to-transparent" />
                  {isCustomPreview && (
                    <button
                      type="button"
                      onClick={() => setPreviewPlaceId(null)}
                      aria-label="Return to active tour route"
                      className="absolute top-1.5 right-1.5 z-20 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-black/55 text-[11px] font-bold text-white hover:bg-[#D4AF37] hover:text-[#0B221C]"
                    >
                      ×
                    </button>
                  )}
                  <div className="absolute bottom-1.5 left-2 right-2 z-20">
                    <span className="block text-[9px] font-semibold uppercase tracking-[0.14em] text-[#E5C158] sm:text-[10px]">
                      {isCustomPreview ? 'Extension Stop' : spotlightPlace.region}
                    </span>
                    <span className="block truncate font-display text-sm font-semibold leading-tight text-white sm:text-base">
                      {spotlightPlace.name}
                    </span>
                  </div>
                </div>
                {isCustomPreview && (
                  <Link
                    href="/contact"
                    className="mt-1.5 block rounded-lg bg-[#D4AF37]/15 py-1 text-center text-[10px] font-semibold uppercase tracking-[0.12em] text-[#E5C158] transition-colors hover:bg-[#D4AF37] hover:text-[#0B221C] no-underline"
                  >
                    Add to Custom Tour →
                  </Link>
                )}
              </div>
            )}
            </div>

            {/* Docked Bottom Atlas Playback & Progress HUD (never covers Southern Coast stops) */}
            <div className="relative z-20 flex items-center gap-2.5 border-t border-[#D4AF37]/25 bg-[#04130F]/95 px-3.5 py-2.5 backdrop-blur-md">
              <button
                type="button"
                onClick={() => jumpToStop(activeStopIndex === 0 ? selectedIds.length - 1 : activeStopIndex - 1)}
                aria-label="Previous stop"
                className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-sm text-[#F8F4EA] transition-colors hover:border-[#D4AF37] hover:text-[#E5C158]"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                aria-label={isPaused ? 'Resume route animation' : 'Pause route animation'}
                className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#D4AF37] text-[10px] font-bold text-[#0B221C] shadow-sm transition-transform hover:scale-105"
              >
                {isPaused ? '▶' : '❚❚'}
              </button>
              <button
                type="button"
                onClick={() => jumpToStop((activeStopIndex + 1) % selectedIds.length)}
                aria-label="Next stop"
                className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-sm text-[#F8F4EA] transition-colors hover:border-[#D4AF37] hover:text-[#E5C158]"
              >
                ›
              </button>

              <div className="min-w-0 flex-1 pl-0.5">
                <div className="flex items-center justify-between text-[11px] font-medium tracking-wider text-[#F8F4EA]/85">
                  <span className="truncate font-semibold text-[#E5C158]">
                    Stop {activeStopIndex + 1}/{selectedIds.length} · {activePlace?.name}
                  </span>
                  <span className="ml-2 shrink-0 text-[10px] text-white/60">{routePercent}%</span>
                </div>
                <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-white/15">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#D4AF37] to-[#34D399] transition-[width] duration-150"
                    style={{ width: `${routePercent}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
