import Image from 'next/image';
import React from 'react';

export type ImageSpaceTone = 'emerald' | 'ocean' | 'sun' | 'forest' | 'earth' | 'mist';

const TONE_GRADIENTS: Record<ImageSpaceTone, string> = {
  emerald: 'linear-gradient(135deg, #0e2a23 0%, #0b7a35 55%, #1c5a3f 100%)',
  ocean: 'linear-gradient(135deg, #0a2540 0%, #0369c4 58%, #2689b8 100%)',
  sun: 'linear-gradient(135deg, #2d3e23 0%, #7d6812 52%, #c9970a 100%)',
  forest: 'linear-gradient(135deg, #102a1f 0%, #1f5c3a 55%, #4a7c45 100%)',
  earth: 'linear-gradient(135deg, #3e281d 0%, #704623 55%, #a86c34 100%)',
  mist: 'linear-gradient(135deg, #d8ecdf 0%, #c1e0cc 55%, #e5f3ea 100%)',
};

type ImageSpaceProps = {
  /** Descriptive slot label for where a future photo goes */
  label: string;
  /** Optional public image path (renders real photo when provided) */
  src?: string;
  /** Optional alt text for the image (defaults to label) */
  alt?: string;
  /** Prioritize loading for above-the-fold hero images */
  priority?: boolean;
  /** Override native loading strategy (e.g. "eager" for horizontal Ticker items) */
  loading?: 'lazy' | 'eager';
  /** Responsive sizes hint for next/image */
  sizes?: string;
  /** Optional CSS object-position (e.g. "center top") */
  objectPosition?: string;
  /** Suggested dimensions or aspect ratio note (e.g. "16:9 · 1920×1080") */
  ratio?: string;
  /** Visual gradient tone matching the slot's mood */
  tone?: ImageSpaceTone;
  /** Compact mode for small thumbnails (hero tickets, avatars) */
  compact?: boolean;
  /** Show bottom legibility fade like Travel-Sample cards */
  legibilityFade?: boolean;
  /** Optional className for container sizing */
  className?: string;
  /** Optional inline style */
  style?: React.CSSProperties;
  /** Optional alignment override for the badge so overlays don't collide */
  badgePosition?: 'center' | 'top-left' | 'top-right';
};

/**
 * ImageSpace — zero-image architectural placeholder matching Travel-Sample's
 * image framing, hover zoom (.lil-image-space-inner), and legibility gradients.
 */
export default function ImageSpace({
  label,
  src,
  alt,
  priority = false,
  loading,
  sizes = '(max-width: 768px) 100vw, 50vw',
  objectPosition = 'center',
  ratio = '16:10',
  tone = 'emerald',
  compact = false,
  legibilityFade = false,
  className = '',
  style,
  badgePosition = 'center',
}: ImageSpaceProps) {
  const isLight = tone === 'mist';
  const textColor = isLight ? 'var(--color-ink)' : 'var(--color-warm)';
  const borderColor = isLight ? 'rgba(14, 42, 35, 0.16)' : 'rgba(255, 248, 235, 0.28)';
  const pillBg = isLight ? 'rgba(255, 255, 255, 0.78)' : 'rgba(14, 42, 35, 0.56)';

  const positionClasses =
    badgePosition === 'top-left'
      ? 'items-start justify-start p-4'
      : badgePosition === 'top-right'
        ? 'items-start justify-end p-4'
        : 'items-center justify-center p-3 text-center';

  if (src) {
    return (
      <div
        className={`relative overflow-hidden select-none ${className}`}
        style={{ borderRadius: 'inherit', background: TONE_GRADIENTS[tone], ...style }}
      >
        <div className="lil-image-space-inner absolute inset-0">
          <Image
            src={src}
            alt={alt || label}
            fill
            priority={priority}
            loading={priority ? undefined : loading}
            sizes={sizes}
            className="object-cover"
            style={{ objectPosition }}
          />
        </div>

        {legibilityFade && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(14, 42, 35, 0) 35%, rgba(14, 42, 35, 0.18) 60%, rgba(14, 42, 35, 0.9) 100%)',
            }}
          />
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden select-none ${className}`}
      style={{ borderRadius: 'inherit', ...style }}
      aria-label={`Image space: ${label}`}
    >
      <div
        className={`lil-image-space-inner absolute inset-0 ${isLight ? 'lil-placeholder-grid-light' : 'lil-placeholder-grid'}`}
        style={{ backgroundImage: undefined, background: TONE_GRADIENTS[tone] }}
      >
        <div
          className={`absolute inset-0 ${isLight ? 'lil-placeholder-grid-light' : 'lil-placeholder-grid'}`}
        />
        {/* Decorative horizon silhouette inside the frame */}
        <svg
          aria-hidden="true"
          viewBox="0 0 400 220"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full opacity-20"
        >
          <path
            d="M0 165 Q90 110 175 145 T320 120 L400 140 L400 220 L0 220 Z"
            fill={isLight ? '#0B7A35' : '#FFFFFF'}
          />
          <circle
            cx="325"
            cy="56"
            r="22"
            fill="none"
            stroke={isLight ? '#0B7A35' : '#FECE04'}
            strokeWidth="1.5"
            strokeDasharray="3 4"
          />
        </svg>
      </div>

      {legibilityFade && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(14, 42, 35, 0) 35%, rgba(14, 42, 35, 0.16) 60%, rgba(14, 42, 35, 0.92) 100%)',
          }}
        />
      )}

      {compact ? (
        <div className="relative z-10 flex h-full w-full items-center justify-center p-1">
          <div
            className="flex flex-col items-center justify-center rounded-md px-1.5 py-1 text-center"
            style={{
              backgroundColor: pillBg,
              border: `1px dashed ${borderColor}`,
              color: textColor,
            }}
          >
            <svg
              aria-hidden="true"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <circle cx="8.5" cy="10.5" r="1.5" />
              <path d="m21 15-5-5L5 19" />
            </svg>
          </div>
        </div>
      ) : (
        <div className={`relative z-10 flex h-full w-full ${positionClasses}`}>
          <div
            className="inline-flex max-w-full flex-col items-center gap-1 rounded-xl px-3 py-2 backdrop-blur-sm"
            style={{
              backgroundColor: pillBg,
              border: `1px dashed ${borderColor}`,
              color: textColor,
            }}
          >
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider">
              <svg
                aria-hidden="true"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke={isLight ? '#0B7A35' : '#FECE04'}
                strokeWidth="1.9"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <circle cx="8.5" cy="10.5" r="1.5" />
                <path d="m21 15-5-5L5 19" />
              </svg>
              <span className="truncate">{label}</span>
            </div>
            <span className="text-[10px] font-semibold opacity-75">
              IMAGE SPACE · {ratio}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
