'use client';

import React, { useEffect, useRef, useState } from 'react';

const STRENGTH = 1.15;
const PATH_D = 'M40 320 C85 285 28 132 148 159 S280 290 313 154 S355 33 448 46';
const CHAPTERS = ['Dream it.', 'Route it.', 'Live Sri Lanka.'];

const clamp = (v: number) => Math.min(1, Math.max(0, v));

type Pt = [number, number];

const SEGMENTS: Pt[][] = [
  [
    [40, 320],
    [85, 285],
    [28, 132],
    [148, 159],
  ],
  [
    [148, 159],
    [268, 186],
    [280, 290],
    [313, 154],
  ],
  [
    [313, 154],
    [346, 18],
    [355, 33],
    [448, 46],
  ],
];

function samplePath(t: number): Pt {
  const seg = Math.min(2, Math.floor(clamp(t) * 3));
  const u = clamp(t * 3 - seg);
  const r = 1 - u;
  const [p0, p1, p2, p3] = SEGMENTS[seg];
  return [
    r * r * r * p0[0] + 3 * r * r * u * p1[0] + 3 * r * u * u * p2[0] + u * u * u * p3[0],
    r * r * r * p0[1] + 3 * r * r * u * p1[1] + 3 * r * u * u * p2[1] + u * u * u * p3[1],
  ];
}

const SAMPLES: Pt[] = Array.from({ length: 241 }, (_, i) => samplePath(i / 240));
const LENGTHS: number[] = SAMPLES.reduce<number[]>((acc, p, i) => {
  acc.push(i === 0 ? 0 : acc[i - 1] + Math.hypot(p[0] - SAMPLES[i - 1][0], p[1] - SAMPLES[i - 1][1]));
  return acc;
}, []);

function pointAt(t: number) {
  const target = clamp(t) * LENGTHS[240];
  let i = 1;
  while (i < 240 && LENGTHS[i] < target) i++;
  const a = SAMPLES[i - 1];
  const b = SAMPLES[i];
  const f = (target - LENGTHS[i - 1]) / Math.max(0.001, LENGTHS[i] - LENGTHS[i - 1]);
  return {
    x: a[0] + (b[0] - a[0]) * f,
    y: a[1] + (b[1] - a[1]) * f,
    angle: (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI,
  };
}

const NODES = [
  { x: 40, y: 320, n: '01' },
  { x: 148, y: 159, n: '02' },
  { x: 448, y: 46, n: '03' },
];

/**
 * OpenAirFlightRoute — scroll-driven SVG route & moving marker,
 * modeled directly on Travel-Sample's OpenAirFlightRoute.tsx.
 */
export default function OpenAirFlightRoute() {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;

    const measure = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      if (reduced.matches) {
        setProgress(0.85);
        return;
      }
      const rect = el.getBoundingClientRect();
      const viewport = window.innerHeight || document.documentElement.clientHeight;
      setProgress(
        clamp(
          ((viewport * 0.92 - rect.top) / (viewport * 0.82 + rect.height * 0.26) - 0.5) *
            STRENGTH +
            0.5,
        ),
      );
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', schedule, { capture: true, passive: true });
    window.addEventListener('resize', schedule);
    reduced.addEventListener('change', schedule);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule, true);
      window.removeEventListener('resize', schedule);
      reduced.removeEventListener('change', schedule);
    };
  }, []);

  const plane = pointAt(progress);
  const chapter = progress < 0.33 ? 0 : progress < 0.69 ? 1 : 2;
  const dashoffset = 1 - progress;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="flex h-full w-full flex-col justify-center overflow-hidden rounded-[24px] bg-[#0E2A23] p-5 text-[#FFF8EB] shadow-xl sm:p-6"
    >
      <svg
        viewBox="0 0 490 385"
        className="block h-auto w-full overflow-visible"
        preserveAspectRatio="xMidYMid meet"
      >
        <g stroke="#FFF8EB" fill="none" opacity=".24" strokeWidth=".8">
          {[62, 83, 104, 125].map((r) => (
            <ellipse
              key={r}
              cx="315"
              cy="154"
              rx={r * 1.25}
              ry={r}
              transform="rotate(-24 315 154)"
            />
          ))}
          <circle cx="448" cy="46" r="30" strokeDasharray="2 5" />
          <path d="M12 320H70M40 291V349M428 46H468M448 26V66" />
        </g>
        <path
          d={PATH_D}
          fill="none"
          stroke="#FFF8EB"
          opacity=".55"
          strokeWidth="1.7"
          strokeDasharray="3 8"
          strokeLinecap="round"
        />
        <path
          d={PATH_D}
          pathLength="1"
          fill="none"
          stroke="#FECE04"
          strokeWidth="3.4"
          strokeDasharray="1"
          strokeDashoffset={dashoffset}
          strokeLinecap="round"
        />
        {NODES.map((node, i) => {
          const on = i === 0 ? true : i === 1 ? progress > 0.32 : progress > 0.96;
          const color = on ? '#FECE04' : '#FFF8EB';
          return (
            <g key={node.n}>
              <circle cx={node.x} cy={node.y} r="8" stroke={color} strokeWidth="1.6" fill="#0E2A23" />
              <circle cx={node.x} cy={node.y} r="3" fill={color} />
              <text x={node.x + 14} y={node.y + 4} fill="#FFF8EB" fontSize="11" fontWeight="800">
                {node.n}
              </text>
            </g>
          );
        })}
        <g fill="#FFF8EB" fontSize="11" fontWeight="800" letterSpacing="1.4">
          <text x="25" y="365">COLOMBO ARRIVAL</text>
          <text x="460" y="14" textAnchor="end">ISLAND MEMORIES</text>
        </g>
        <g transform={`translate(${plane.x} ${plane.y}) rotate(${plane.angle})`}>
          <circle r="24" stroke="#FECE04" fill="none" opacity=".45" strokeDasharray="2 5" />
          <circle r="17" fill="#FECE04" stroke="#FFF8EB" strokeWidth="1.5" />
          <path
            d="M-10 -2 L2 -2 -4 -10 0 -10 7 -2 13 0 7 2 0 10 -4 10 2 2 -10 2 -13 6 -16 6 -14 0 -16 -6 -13 -6Z"
            fill="#0E2A23"
          />
        </g>
      </svg>

      <div className="mt-3 flex items-end justify-between gap-4 border-t border-white/25 pt-3">
        <div>
          <div className="text-[10px] font-extrabold uppercase tracking-[0.16em] opacity-80">
            YOUR JOURNEY STEP · 0{chapter + 1}/03
          </div>
          <div className="font-hand text-3xl font-bold text-[#FECE04] sm:text-4xl">
            {CHAPTERS[chapter]}
          </div>
        </div>
        <div className="flex items-center gap-1.5 pb-2">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="h-1 w-6 rounded-full"
              style={{
                backgroundColor: i <= chapter ? '#FECE04' : 'rgba(255,248,235,0.28)',
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
