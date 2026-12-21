'use client';

import Image from 'next/image';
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

const BASE_PX_PER_SEC = 140;
const DWELL_STOP_MS = 1350;
const DWELL_FINISH_MS = 1600;

function getLabelOffset(pos: MapPlace['labelPos']): {
  dx: number;
  dy: number;
  anchor: 'start' | 'end' | 'middle';
} {
  switch (pos) {
    case 'left':
      return { dx: -14, dy: 4, anchor: 'end' };
    case 'right':
      return { dx: 14, dy: 4, anchor: 'start' };
    case 'top':
      return { dx: 0, dy: -16, anchor: 'middle' };
    case 'bottom':
      return { dx: 0, dy: 22, anchor: 'middle' };
  }
}

export default function PackageRouteMap() {
  const [activeRouteIndex, setActiveRouteIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  const [legLengths, setLegLengths] = useState<number[]>([]);
  const [currentLegIndex, setCurrentLegIndex] = useState(0);
  const [currentLegProgressPx, setCurrentLegProgressPx] = useState(0);
  const [activeStopIndex, setActiveStopIndex] = useState(0);
  const [carPose, setCarPose] = useState<CarPose | null>(null);
  const [visitedIds, setVisitedIds] = useState<Set<string>>(() => new Set(['colombo']));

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
    if (reducedMotion || !isVisible || legs.length === 0 || legLengths.length === 0) {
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
            // Seamlessly restart loop from Stop 1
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
  }, [reducedMotion, isVisible, legs.length, legLengths, selectedIds, sampleCarPose]);

  const activePlaceId = selectedIds[activeStopIndex] ?? selectedIds[0];
  const activePlace = activePlaceId ? MAP_PLACE_BY_ID[activePlaceId] : null;
  const uniqueStopIds = useMemo(() => Array.from(selectedOrderMap.keys()), [selectedOrderMap]);

  return (
    <section
      ref={sectionRef}
      id="package-routes"
      className="relative overflow-hidden border-y border-[#D4AF37]/25 bg-[#F4F0E6] py-8 sm:py-12"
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

      <div className="relative z-10 mx-auto grid max-w-[1200px] items-center gap-8 px-6 lg:grid-cols-12 lg:gap-12 sm:px-10">
        {/* Left: Compact Package Tabs & Animated Route Readout */}
        <div className="min-w-0 space-y-5 lg:col-span-6">
          <SectionTag label="Package Routes" />
          <h2 className="font-display text-3xl font-medium tracking-tight text-[#0B221C] sm:text-4xl md:text-5xl">
            See where each{' '}
            <span className="italic text-[#124C36]">journey leads</span>
          </h2>
          <p className="max-w-lg text-sm leading-relaxed text-[#466357] sm:text-base">
            Select a package below to preview its live Sri Lanka circuit from ancient
            rock citadels and misty tea hills to wildlife safaris and southern beaches.
          </p>

          {/* 3 Package Tabs (clean open selector tabs) */}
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
                      ? 'bg-[#0B221C] text-[#E5C158] shadow-sm'
                      : 'border border-[#E3DED3] bg-white text-[#0B221C] hover:border-[#D4AF37]'
                  }`}
                >
                  {pkg.label}
                </button>
              );
            })}
          </div>

          {/* Open Route Info & Stop Trail (no heavy cards) */}
          <div className="space-y-3 border-t border-[#E3DED3] pt-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="font-display text-xl font-semibold text-[#0B221C]">
                  {activePackage.duration}
                </p>
                <p className="text-xs text-[#466357] sm:text-sm">
                  {activePackage.highlights}
                </p>
              </div>
              <span className="shrink-0 text-xs font-semibold uppercase tracking-[0.16em] text-[#8F6F22]">
                ~{totalKm} km route
              </span>
            </div>

            {/* Live Stop Indicator */}
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className="mr-1 font-semibold uppercase tracking-wider text-[#8F6F22]">
                {activePlace ? `Now at ${activePlace.name}:` : 'Stops:'}
              </span>
              {uniqueStopIds.map((id, idx) => {
                const place = MAP_PLACE_BY_ID[id];
                if (!place) return null;
                const isCurrent = activePlaceId === id;
                const isDone = visitedIds.has(id);
                return (
                  <React.Fragment key={id}>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-medium transition-colors ${
                        isCurrent
                          ? 'bg-[#D4AF37] text-[#0B221C] font-semibold'
                          : isDone
                          ? 'bg-[#EBE7DC] text-[#0B221C]'
                          : 'text-[#466357]'
                      }`}
                    >
                      {place.name}
                    </span>
                    {idx < uniqueStopIds.length - 1 && (
                      <span aria-hidden="true" className="text-[#8F6F22]/45">
                        →
                      </span>
                    )}
                  </React.Fragment>
                );
              })}
            </div>

            <div className="pt-2">
              <CtaButton href={`/tours/${activePackage.slug}`} tone="green">
                View {activePackage.label}
              </CtaButton>
            </div>
          </div>
        </div>

        {/* Right: Animated Map */}
        <div className="relative min-w-0 flex justify-center lg:col-span-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 m-auto h-[85%] w-[85%] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.14)_0%,rgba(18,76,54,0.08)_48%,transparent_72%)] blur-2xl"
          />
          <div className="relative aspect-[7/10] w-full max-w-[340px] overflow-hidden rounded-3xl border border-[#144333] bg-gradient-to-br from-[#071E18] via-[#0B2E24] to-[#061813] shadow-[0_22px_55px_rgba(14,42,35,0.26)] select-none sm:max-w-[380px] lg:max-w-[400px]">
            <svg
              viewBox={`0 0 ${MAP_VIEWBOX.width} ${MAP_VIEWBOX.height}`}
              className="block h-full w-full"
              preserveAspectRatio="xMidYMid meet"
              aria-label={`Animated map of the ${activePackage.label} Sri Lanka tour route`}
            >
              <defs>
                <linearGradient id="lilMapLand" x1="15%" y1="0%" x2="85%" y2="100%">
                  <stop offset="0%" stopColor="#1B5E3F" />
                  <stop offset="50%" stopColor="#124731" />
                  <stop offset="100%" stopColor="#0D3526" />
                </linearGradient>

                <radialGradient id="lilHighlandGlow" cx="54%" cy="67%" r="24%">
                  <stop offset="0%" stopColor="#34D399" stopOpacity="0.26" />
                  <stop offset="60%" stopColor="#10B981" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
                </radialGradient>

                <linearGradient id="lilRouteGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FECE04" />
                  <stop offset="55%" stopColor="#F97316" />
                  <stop offset="100%" stopColor="#34D399" />
                </linearGradient>

                <linearGradient id="lilHeadlight" x1="0%" y1="50%" x2="100%" y2="50%">
                  <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.58" />
                  <stop offset="100%" stopColor="#FEF08A" stopOpacity="0" />
                </linearGradient>

                <filter id="lilMapShadow" x="-40%" y="-40%" width="180%" height="180%">
                  <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#000" floodOpacity="0.55" />
                </filter>
              </defs>

              {/* Subtle latitude/longitude graticule */}
              <g stroke="#34D399" strokeOpacity="0.08" strokeWidth="1" strokeDasharray="3 7">
                {[180, 340, 500, 660, 820].map((y) => (
                  <line key={`lat-${y}`} x1="25" y1={y} x2="675" y2={y} />
                ))}
                {[140, 280, 420, 560].map((x) => (
                  <line key={`lng-${x}`} x1={x} y1="30" x2={x} y2="970" />
                ))}
              </g>

              {/* Compact Compass */}
              <g transform="translate(86, 86)" opacity="0.55">
                <circle r="28" fill="none" stroke="#34D399" strokeOpacity="0.25" strokeWidth="1" />
                <polygon points="0,-24 4.5,-5 0,-9 -4.5,-5" fill="#FECE04" />
                <polygon points="0,24 4.5,5 0,9 -4.5,5" fill="#64748B" />
                <text
                  x="0"
                  y="-30"
                  textAnchor="middle"
                  fill="#FECE04"
                  fontSize="10"
                  fontWeight="700"
                >
                  N
                </text>
              </g>

              {/* Coastal halo + Sri Lanka island fill */}
              <path
                d={SRI_LANKA_OUTLINE_PATH}
                fill="none"
                stroke="#34D399"
                strokeOpacity="0.18"
                strokeWidth="12"
                strokeLinejoin="round"
              />
              <path
                d={SRI_LANKA_OUTLINE_PATH}
                fill="url(#lilMapLand)"
                stroke="#6EE7B7"
                strokeOpacity="0.55"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <g>
                {SRI_LANKA_PROVINCES.map((prov) => (
                  <path
                    key={prov.name}
                    d={prov.path}
                    fill="transparent"
                    stroke="#A7F3D0"
                    strokeOpacity="0.15"
                    strokeWidth="0.9"
                    strokeLinejoin="round"
                  />
                ))}
              </g>
              <path d={SRI_LANKA_OUTLINE_PATH} fill="url(#lilHighlandGlow)" pointerEvents="none" />

              {/* Full dashed package corridor */}
              <g>
                {legs.map((leg, idx) => (
                  <path
                    key={`base-${activePackage.slug}-${idx}`}
                    ref={(el) => {
                      legPathRefs.current[idx] = el;
                    }}
                    d={leg.pathD}
                    fill="none"
                    stroke="#A7F3D0"
                    strokeOpacity="0.32"
                    strokeWidth="3.4"
                    strokeLinecap="round"
                    strokeDasharray="6 7"
                  />
                ))}
              </g>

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
                      strokeWidth="5"
                      strokeLinecap="round"
                      strokeDasharray={len || 1}
                      strokeDashoffset={isLegVisible ? dashOffset : len || 1}
                      style={{
                        opacity: isLegVisible ? 1 : 0,
                        filter: 'drop-shadow(0 0 6px rgba(254, 206, 4, 0.55))',
                      }}
                    />
                  );
                })}
              </g>

              {/* City markers (package stops highlighted, other context dots understated) */}
              <g>
                {MAP_PLACES.map((place) => {
                  const order = selectedOrderMap.get(place.id);
                  const isSelected = order !== undefined;
                  const isActive = activePlaceId === place.id;
                  const isVisited = visitedIds.has(place.id);
                  const label = getLabelOffset(place.labelPos);

                  return (
                    <g key={place.id} transform={`translate(${place.x}, ${place.y})`}>
                      {isActive && (
                        <>
                          <circle
                            r="17"
                            fill="none"
                            stroke="#FECE04"
                            strokeWidth="2.2"
                            className="lil-map-pulse-ring"
                          />
                          <circle r="13" fill="#FECE04" fillOpacity="0.2" />
                        </>
                      )}

                      {isSelected ? (
                        <g filter="url(#lilMapShadow)">
                          <circle
                            r={isActive ? 11.5 : 9.5}
                            fill={isActive ? '#FECE04' : isVisited ? '#10B981' : '#062018'}
                            stroke={isActive ? '#FFFBEB' : isVisited ? '#A7F3D0' : '#FECE04'}
                            strokeWidth="2.2"
                          />
                          <text
                            y="3.6"
                            textAnchor="middle"
                            fill={isActive || isVisited ? '#06131F' : '#FEF3C7'}
                            fontSize="10"
                            fontWeight="800"
                          >
                            {order}
                          </text>
                        </g>
                      ) : (
                        <circle
                          r="3.2"
                          fill="#1E4D3B"
                          stroke="#6EE7B7"
                          strokeOpacity="0.35"
                          strokeWidth="1"
                        />
                      )}

                      {isSelected && (
                        <g transform={`translate(${label.dx}, ${label.dy})`}>
                          <text
                            textAnchor={label.anchor}
                            fontSize="12"
                            fontWeight="700"
                            fill="#04120D"
                            stroke="#04120D"
                            strokeWidth="3.8"
                            strokeLinejoin="round"
                            opacity="0.92"
                          >
                            {place.name}
                          </text>
                          <text
                            textAnchor={label.anchor}
                            fontSize="12"
                            fontWeight="700"
                            fill={isActive ? '#FECE04' : '#F8FAFC'}
                          >
                            {place.name}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}
              </g>

              {/* Animated Expedition Vehicle */}
              {carPose && (
                <g
                  transform={`translate(${carPose.x}, ${carPose.y}) rotate(${carPose.angle})`}
                  filter="url(#lilMapShadow)"
                  style={{ pointerEvents: 'none' }}
                >
                  <polygon
                    points="14,-5 54,-17 54,17 14,5"
                    fill="url(#lilHeadlight)"
                    opacity="0.92"
                  />
                  <rect x="-15" y="-9.5" width="30" height="19" rx="6" fill="#000" fillOpacity="0.45" />
                  <rect x="-11" y="-10" width="7" height="2.5" rx="1" fill="#0F172A" />
                  <rect x="4" y="-10" width="7" height="2.5" rx="1" fill="#0F172A" />
                  <rect x="-11" y="7.5" width="7" height="2.5" rx="1" fill="#0F172A" />
                  <rect x="4" y="7.5" width="7" height="2.5" rx="1" fill="#0F172A" />
                  <rect
                    x="-14"
                    y="-8"
                    width="28"
                    height="16"
                    rx="5"
                    fill="#F97316"
                    stroke="#FFF7ED"
                    strokeWidth="1.2"
                  />
                  <rect x="4" y="-5" width="8" height="10" rx="2" fill="#EA580C" />
                  <path d="M2,-6.2 L7,-5 L7,5 L2,6.2 Z" fill="#BAE6FD" opacity="0.92" />
                  <rect x="-9" y="-5.5" width="10.5" height="11" rx="2.5" fill="#FB923C" />
                  <circle cx="13.5" cy="-4.8" r="1.5" fill="#FEF08A" />
                  <circle cx="13.5" cy="4.8" r="1.5" fill="#FEF08A" />
                  <circle cx="-13.6" cy="-5" r="1.2" fill="#EF4444" />
                  <circle cx="-13.6" cy="5" r="1.2" fill="#EF4444" />
                </g>
              )}
            </svg>

            {/* Persistent Compact Location Photo Card (preloaded per stop so images swap seamlessly) */}
            {activePlace && (
              <div className="lil-map-postcard pointer-events-none absolute top-2.5 right-2.5 z-20 w-[104px] overflow-hidden rounded-xl border border-[#FECE04]/45 bg-[#061813]/92 p-1 shadow-[0_12px_28px_rgba(0,0,0,0.55)] backdrop-blur-md sm:top-3.5 sm:right-3.5 sm:w-[152px]">
                <div className="relative h-[60px] w-full overflow-hidden rounded-lg bg-[#0B2E24] sm:h-[92px]">
                  {uniqueStopIds.map((id) => {
                    const place = MAP_PLACE_BY_ID[id];
                    if (!place) return null;
                    const isCurrent = id === activePlace.id;
                    return (
                      <Image
                        key={id}
                        src={place.image}
                        alt={place.name}
                        fill
                        sizes="130px"
                        loading="eager"
                        className={`object-cover transition-opacity duration-300 ${
                          isCurrent ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                    );
                  })}
                  <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#061813]/85 via-transparent to-transparent" />
                  <span className="absolute bottom-1 left-1.5 right-1.5 z-20 truncate font-display text-[10px] font-extrabold leading-tight text-white">
                    {activePlace.name}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
