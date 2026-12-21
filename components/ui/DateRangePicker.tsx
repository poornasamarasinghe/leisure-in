'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  formatDateRange,
  parseDateRangeValue,
  parseIsoDate,
  toIsoDate,
} from '@/lib/formValidation';

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

type DateRangePickerProps = {
  id: string;
  name: string;
  value: string;
  onChange: (nextValue: string) => void;
  onBlur?: () => void;
  hasError?: boolean;
  errorId?: string;
  tone?: 'light' | 'dark';
  placeholder?: string;
};

/**
 * DateRangePicker — interactive calendar popover with Month/Year selectors
 * and arrival–departure range selection, themed for light and dark forms.
 */
export default function DateRangePicker({
  id,
  name,
  value,
  onChange,
  onBlur,
  hasError = false,
  errorId,
  tone = 'light',
  placeholder = 'Select arrival & return dates',
}: DateRangePickerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [todayIso, setTodayIso] = useState('');
  const [viewYear, setViewYear] = useState(2026);
  const [viewMonth, setViewMonth] = useState(11);

  const { start, end } = parseDateRangeValue(value);
  const displayText = formatDateRange(value);

  useEffect(() => {
    if (!open) return;
    const onDocPointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
        onBlur?.();
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        onBlur?.();
      }
    };
    document.addEventListener('pointerdown', onDocPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onDocPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onBlur]);

  const baseYear = todayIso ? Number(todayIso.slice(0, 4)) : 2026;
  const years = Array.from({ length: 4 }, (_, i) => baseYear + i);

  const firstOfMonth = new Date(viewYear, viewMonth, 1);
  const startDayOfWeek = firstOfMonth.getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const shiftMonth = (delta: number) => {
    const next = new Date(viewYear, viewMonth + delta, 1);
    if (next.getFullYear() < baseYear || next.getFullYear() > baseYear + 3) return;
    setViewYear(next.getFullYear());
    setViewMonth(next.getMonth());
  };

  const handleDayClick = (iso: string) => {
    if (todayIso && iso < todayIso) return;
    if (!start || (start && end)) {
      onChange(iso);
      return;
    }
    if (iso < start) {
      onChange(iso);
      return;
    }
    if (iso === start) {
      onChange(iso);
      setOpen(false);
      onBlur?.();
      return;
    }
    onChange(`${start}..${iso}`);
    setOpen(false);
    onBlur?.();
  };

  const isDark = tone === 'dark';
  const triggerClass = isDark
    ? `flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-sm focus:outline-none ${
        hasError
          ? 'border-[#FFB4AB] bg-[#D0141B]/20 text-white focus:border-[#FFB4AB]'
          : 'border-white/20 bg-white/10 text-white focus:border-[#FECE04]'
      }`
    : `flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-3 text-left text-sm focus:bg-white focus:outline-none ${
        hasError
          ? 'border-[#D0141B] bg-[#FFF5F5] text-[#0E2A23] focus:border-[#D0141B]'
          : 'border-[#D4E8DA] bg-[#EFF8F1]/50 text-[#0E2A23] focus:border-[#0B7A35]'
      }`;

  return (
    <div ref={containerRef} className="relative w-full">
      <input type="hidden" name={name} value={value} />
      <button
        id={id}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-describedby={errorId}
        onClick={() => {
          if (!open) {
            const now = new Date();
            setTodayIso(toIsoDate(now));
            const target = parseIsoDate(start) ?? now;
            setViewYear(target.getFullYear());
            setViewMonth(target.getMonth());
          }
          setOpen((v) => !v);
        }}
        className={triggerClass}
      >
        <span
          className={`min-w-0 truncate ${
            displayText
              ? 'font-medium'
              : isDark
                ? 'text-white/45'
                : 'text-[#2D5E46]/70'
          }`}
        >
          {displayText || placeholder}
        </span>
        <svg
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke={isDark ? '#FECE04' : '#0B7A35'}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="shrink-0"
        >
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18" />
        </svg>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Choose arrival and return dates"
          className="absolute left-0 z-40 mt-2 w-full max-w-full rounded-2xl border border-[#D4E8DA] bg-white p-3 text-[#0E2A23] shadow-2xl sm:w-[310px]"
        >
          {/* Month & Year Navigation */}
          <div className="mb-2.5 flex items-center justify-between gap-1.5">
            <button
              type="button"
              aria-label="Previous month"
              onClick={() => shiftMonth(-1)}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#D4E8DA] bg-[#EFF8F1] text-sm font-bold text-[#0E2A23] hover:border-[#0B7A35]"
            >
              ‹
            </button>

            <div className="flex min-w-0 flex-1 items-center justify-center gap-1.5">
              <select
                aria-label="Select month"
                value={viewMonth}
                onChange={(e) => setViewMonth(Number(e.target.value))}
                className="min-w-0 rounded-lg border border-[#D4E8DA] bg-[#EFF8F1] px-2 py-1 text-xs font-extrabold text-[#0E2A23] focus:border-[#0B7A35] focus:outline-none"
              >
                {MONTH_NAMES.map((m, idx) => (
                  <option key={m} value={idx}>
                    {m}
                  </option>
                ))}
              </select>

              <select
                aria-label="Select year"
                value={viewYear}
                onChange={(e) => setViewYear(Number(e.target.value))}
                className="rounded-lg border border-[#D4E8DA] bg-[#EFF8F1] px-2 py-1 text-xs font-extrabold text-[#0E2A23] focus:border-[#0B7A35] focus:outline-none"
              >
                {years.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              aria-label="Next month"
              onClick={() => shiftMonth(1)}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#D4E8DA] bg-[#EFF8F1] text-sm font-bold text-[#0E2A23] hover:border-[#0B7A35]"
            >
              ›
            </button>
          </div>

          <p className="mb-2 text-center text-[11px] font-semibold text-[#2D5E46]">
            {!start || (start && end)
              ? 'Tap arrival date'
              : 'Tap return date (or tap same date for 1 day)'}
          </p>

          {/* Weekday Headers */}
          <div className="mb-1 grid grid-cols-7 text-center text-[10px] font-extrabold uppercase tracking-wider text-[#2D5E46]">
            {WEEKDAYS.map((wd) => (
              <span key={wd} className="py-1">
                {wd}
              </span>
            ))}
          </div>

          {/* Calendar Days */}
          <div className="grid grid-cols-7 gap-0.5 text-center">
            {Array.from({ length: startDayOfWeek }, (_, i) => (
              <span key={`pad-${i}`} aria-hidden="true" />
            ))}
            {Array.from({ length: daysInMonth }, (_, i) => {
              const day = i + 1;
              const iso = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
              const disabled = Boolean(todayIso && iso < todayIso);
              const isStart = iso === start;
              const isEnd = iso === end;
              const inRange = Boolean(start && end && iso > start && iso < end);

              return (
                <button
                  key={iso}
                  type="button"
                  disabled={disabled}
                  aria-label={`${day} ${MONTH_NAMES[viewMonth]} ${viewYear}`}
                  aria-pressed={isStart || isEnd}
                  onClick={() => handleDayClick(iso)}
                  className={`flex h-8 w-full items-center justify-center rounded-lg text-xs font-bold transition-colors ${
                    disabled
                      ? 'cursor-not-allowed text-[#0E2A23]/25'
                      : isStart || isEnd
                        ? 'bg-[#0B7A35] text-white shadow-sm'
                        : inRange
                          ? 'bg-[#FECE04]/35 text-[#0E2A23]'
                          : 'text-[#0E2A23] hover:bg-[#EFF8F1]'
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>

          {/* Footer Actions */}
          <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#D4E8DA] pt-2.5">
            <button
              type="button"
              onClick={() => {
                onChange('');
              }}
              className="text-xs font-bold text-[#2D5E46] underline hover:text-[#0E2A23]"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onBlur?.();
              }}
              className="rounded-full bg-[#FECE04] px-3.5 py-1 text-xs font-extrabold text-[#0E2A23]"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
