'use client';

import React, { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { LANGUAGES } from '@/data/languages';
import CountryFlag from '@/components/layout/CountryFlag';

declare global {
  interface Window {
    google?: {
      translate?: {
        TranslateElement?: new (
          options: {
            pageLanguage: string;
            includedLanguages?: string;
            autoDisplay?: boolean;
          },
          containerId: string,
        ) => unknown;
      };
    };
    googleTranslateElementInit?: () => void;
  }
}

const langListeners = new Set<() => void>();

function subscribeLangCookie(listener: () => void) {
  langListeners.add(listener);
  return () => {
    langListeners.delete(listener);
  };
}

function notifyLangCookieChange() {
  langListeners.forEach((listener) => listener());
}

function getCookieLang(): string {
  if (typeof document === 'undefined') return 'en';
  const match = document.cookie.match(/(?:^|;\s*)googtrans=\/en\/([^;]+)/);
  if (!match) return 'en';
  const decoded = decodeURIComponent(match[1]);
  const found = LANGUAGES.find((l) => l.code === decoded);
  return found ? found.code : 'en';
}

function setGoogleTranslateCookie(code: string) {
  const host = window.location.hostname;
  if (code === 'en') {
    document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
    document.cookie = 'googtrans=/en/en; path=/';
    if (host.includes('.')) {
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; domain=.${host}; path=/`;
    }
    return;
  }
  const value = `/en/${code}`;
  document.cookie = `googtrans=${value}; path=/`;
  if (host.includes('.')) {
    document.cookie = `googtrans=${value}; domain=.${host}; path=/`;
  }
}

function dispatchGoogleCombo(code: string): boolean {
  const select = document.querySelector<HTMLSelectElement>('select.goog-te-combo');
  if (!select) return false;
  select.value = code;
  select.dispatchEvent(new Event('change', { bubbles: true }));
  return true;
}

/**
 * LanguageSwitcher — fixed right-side Google Website Translator dock offering
 * 165 languages, live search filtering, and inline SVG country flags.
 */
export default function LanguageSwitcher() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const currentLang = useSyncExternalStore(
    subscribeLangCookie,
    getCookieLang,
    () => 'en',
  );
  const rootRef = useRef<HTMLDivElement | null>(null);
  const searchRef = useRef<HTMLInputElement | null>(null);
  const retryTimerRef = useRef<number | undefined>(undefined);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return LANGUAGES;
    return LANGUAGES.filter(
      (l) =>
        l.label.toLowerCase().includes(q) ||
        l.english.toLowerCase().includes(q) ||
        l.code.toLowerCase().includes(q) ||
        l.short.toLowerCase().includes(q),
    );
  }, [query]);

  useEffect(() => {
    if (!window.googleTranslateElementInit) {
      window.googleTranslateElementInit = () => {
        const container = document.getElementById('google_translate_element');
        const TranslateElement = window.google?.translate?.TranslateElement;
        if (!container || !TranslateElement || container.childElementCount > 0) return;
        new TranslateElement(
          {
            pageLanguage: 'en',
            autoDisplay: false,
          },
          'google_translate_element',
        );
      };
    }

    if (window.google?.translate?.TranslateElement) {
      window.googleTranslateElementInit();
    } else if (!document.getElementById('google-translate-script')) {
      const script = document.createElement('script');
      script.id = 'google-translate-script';
      script.src =
        'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      script.async = true;
      document.body.appendChild(script);
    }

    return () => {
      window.clearInterval(retryTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const selectLanguage = (code: string) => {
    window.clearInterval(retryTimerRef.current);
    setOpen(false);
    setQuery('');
    setGoogleTranslateCookie(code);
    notifyLangCookieChange();

    if (code === 'en') {
      const restored = dispatchGoogleCombo('en');
      if (
        !restored ||
        document.documentElement.classList.contains('translated-ltr') ||
        document.documentElement.classList.contains('translated-rtl')
      ) {
        window.location.reload();
      }
      return;
    }

    if (dispatchGoogleCombo(code)) return;

    let attempts = 0;
    retryTimerRef.current = window.setInterval(() => {
      attempts += 1;
      if (dispatchGoogleCombo(code) || attempts >= 20) {
        window.clearInterval(retryTimerRef.current);
      }
    }, 150);
  };

  const activeOption = LANGUAGES.find((l) => l.code === currentLang) || LANGUAGES[0];

  return (
    <div
      ref={rootRef}
      className="notranslate fixed right-0 bottom-5 z-50 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2"
      translate="no"
    >
      {/* Hidden mount point for Google Website Translator */}
      <div
        id="google_translate_element"
        aria-hidden="true"
        className="pointer-events-none fixed -top-96 left-0 h-0 w-0 overflow-hidden opacity-0"
      />

      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Select language (current: ${activeOption.english})`}
        onClick={() => {
          setOpen((v) => {
            const next = !v;
            if (!next) setQuery('');
            return next;
          });
        }}
        className="flex flex-col items-center gap-1 rounded-l-2xl border border-r-0 border-[#FECE04]/45 bg-[#0E2A23]/95 px-2 py-2.5 text-[11px] font-extrabold uppercase tracking-wider text-[#FFF8EB] shadow-[0_12px_28px_-6px_rgba(14,42,35,0.45)] backdrop-blur-md transition-all hover:border-[#FECE04] hover:pr-3 hover:text-[#FECE04] sm:px-2.5 sm:py-3"
      >
        <CountryFlag countryCode={activeOption.countryCode} />
        <span>{activeOption.short}</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`h-3 w-3 text-[#FECE04] transition-transform ${open ? 'rotate-90' : '-rotate-90'}`}
        >
          <path d="m5 7.5 5 5 5-5" />
        </svg>
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Translate website language"
          className="absolute right-[calc(100%+8px)] bottom-0 z-50 flex max-h-[70vh] w-64 flex-col overflow-hidden rounded-2xl border border-[#D4E8DA] bg-white p-2 shadow-[0_18px_40px_-10px_rgba(14,42,35,0.38)] sm:bottom-auto sm:top-1/2 sm:max-h-[75vh] sm:w-72 sm:-translate-y-1/2"
        >
          <div className="shrink-0 space-y-2 border-b border-[#D4E8DA] pb-2">
            <div className="flex items-center justify-between px-1">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#0B7A35]">
                Google Translate
              </span>
              <span className="text-[10px] font-bold text-[#2D5E46]/75">
                {filtered.length} / {LANGUAGES.length}
              </span>
            </div>
            <label htmlFor="lang-search-input" className="sr-only">
              Search languages
            </label>
            <input
              ref={searchRef}
              id="lang-search-input"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${LANGUAGES.length} languages...`}
              className="w-full rounded-xl border border-[#D4E8DA] bg-[#EFF8F1]/60 px-3 py-1.5 text-xs font-medium text-[#0E2A23] placeholder:text-[#2D5E46]/60 focus:border-[#0B7A35] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="mt-1.5 space-y-0.5 overflow-y-auto pr-0.5">
            {filtered.length > 0 ? (
              filtered.map((lang) => {
                const selected = lang.code === currentLang;
                const showEnglishSub = lang.english.toLowerCase() !== lang.label.toLowerCase();
                return (
                  <button
                    key={lang.code}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    onClick={() => selectLanguage(lang.code)}
                    className={`flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs transition-colors ${
                      selected
                        ? 'bg-[#0B7A35] text-white'
                        : 'text-[#0E2A23] hover:bg-[#EFF8F1] hover:text-[#0B7A35]'
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <CountryFlag countryCode={lang.countryCode} />
                      <span className="min-w-0">
                        <span className="block truncate font-bold">{lang.label}</span>
                        {showEnglishSub && (
                          <span
                            className={`block truncate text-[10px] ${
                              selected ? 'text-[#FFF8EB]/85' : 'text-[#2D5E46]/75'
                            }`}
                          >
                            {lang.english}
                          </span>
                        )}
                      </span>
                    </span>
                    <span
                      className={`shrink-0 text-[10px] font-extrabold uppercase ${
                        selected ? 'text-[#FECE04]' : 'text-[#2D5E46]/70'
                      }`}
                    >
                      {lang.short}
                    </span>
                  </button>
                );
              })
            ) : (
              <p className="px-2 py-4 text-center text-xs font-medium text-[#2D5E46]">
                No languages match &ldquo;{query}&rdquo;.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
