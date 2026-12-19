'use client';

import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';

type LanguageOption = {
  code: string;
  short: string;
  label: string;
  flag: React.ReactNode;
};

function CountryFlag({ code }: { code: string }) {
  switch (code) {
    case 'en':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/15">
          <rect width="24" height="16" fill="#012169" />
          <path d="M0 0l24 16M24 0L0 16" stroke="#FFFFFF" strokeWidth="3.2" />
          <path d="M0 0l24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.4" />
          <path d="M12 0v16M0 8h24" stroke="#FFFFFF" strokeWidth="4.8" />
          <path d="M12 0v16M0 8h24" stroke="#C8102E" strokeWidth="2.8" />
        </svg>
      );
    case 'de':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/15">
          <rect width="24" height="5.33" y="0" fill="#111111" />
          <rect width="24" height="5.34" y="5.33" fill="#DD0000" />
          <rect width="24" height="5.33" y="10.67" fill="#FFCE00" />
        </svg>
      );
    case 'fr':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/15">
          <rect width="8" height="16" x="0" fill="#002395" />
          <rect width="8" height="16" x="8" fill="#FFFFFF" />
          <rect width="8" height="16" x="16" fill="#ED2939" />
        </svg>
      );
    case 'es':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/15">
          <rect width="24" height="16" fill="#AA151B" />
          <rect width="24" height="8" y="4" fill="#F1BF00" />
          <rect width="3" height="4" x="6" y="6" rx="0.5" fill="#AA151B" />
        </svg>
      );
    case 'it':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/15">
          <rect width="8" height="16" x="0" fill="#009246" />
          <rect width="8" height="16" x="8" fill="#FFFFFF" />
          <rect width="8" height="16" x="16" fill="#CE2B37" />
        </svg>
      );
    case 'nl':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/15">
          <rect width="24" height="5.33" y="0" fill="#AE1C28" />
          <rect width="24" height="5.34" y="5.33" fill="#FFFFFF" />
          <rect width="24" height="5.33" y="10.67" fill="#21468B" />
        </svg>
      );
    case 'ru':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/15">
          <rect width="24" height="5.33" y="0" fill="#FFFFFF" />
          <rect width="24" height="5.34" y="5.33" fill="#0039A6" />
          <rect width="24" height="5.33" y="10.67" fill="#D52B1E" />
        </svg>
      );
    case 'zh-CN':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/15">
          <rect width="24" height="16" fill="#DE2910" />
          <polygon points="5,2.2 5.7,4.2 7.8,4.2 6.1,5.4 6.7,7.4 5,6.2 3.3,7.4 3.9,5.4 2.2,4.2 4.3,4.2" fill="#FFDE00" />
          <circle cx="9.8" cy="2.6" r="0.8" fill="#FFDE00" />
          <circle cx="11.2" cy="4.4" r="0.8" fill="#FFDE00" />
          <circle cx="11.2" cy="6.6" r="0.8" fill="#FFDE00" />
          <circle cx="9.6" cy="8.2" r="0.8" fill="#FFDE00" />
        </svg>
      );
    case 'ja':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/15">
          <rect width="24" height="16" fill="#FFFFFF" />
          <circle cx="12" cy="8" r="4.5" fill="#BC002D" />
        </svg>
      );
    case 'hi':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/15">
          <rect width="24" height="5.33" y="0" fill="#FF9933" />
          <rect width="24" height="5.34" y="5.33" fill="#FFFFFF" />
          <rect width="24" height="5.33" y="10.67" fill="#138808" />
          <circle cx="12" cy="8" r="1.9" fill="none" stroke="#000080" strokeWidth="0.9" />
          <circle cx="12" cy="8" r="0.5" fill="#000080" />
        </svg>
      );
    case 'ar':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/15">
          <rect width="24" height="5.33" y="0" fill="#00732F" />
          <rect width="24" height="5.34" y="5.33" fill="#FFFFFF" />
          <rect width="24" height="5.33" y="10.67" fill="#000000" />
          <rect width="6" height="16" x="0" fill="#FF0000" />
        </svg>
      );
    default:
      return null;
  }
}

const LANGUAGES: LanguageOption[] = [
  { code: 'en', short: 'EN', label: 'English', flag: <CountryFlag code="en" /> },
  { code: 'de', short: 'DE', label: 'Deutsch', flag: <CountryFlag code="de" /> },
  { code: 'fr', short: 'FR', label: 'Français', flag: <CountryFlag code="fr" /> },
  { code: 'es', short: 'ES', label: 'Español', flag: <CountryFlag code="es" /> },
  { code: 'it', short: 'IT', label: 'Italiano', flag: <CountryFlag code="it" /> },
  { code: 'nl', short: 'NL', label: 'Nederlands', flag: <CountryFlag code="nl" /> },
  { code: 'ru', short: 'RU', label: 'Русский', flag: <CountryFlag code="ru" /> },
  { code: 'zh-CN', short: 'ZH', label: '中文', flag: <CountryFlag code="zh-CN" /> },
  { code: 'ja', short: 'JA', label: '日本語', flag: <CountryFlag code="ja" /> },
  { code: 'hi', short: 'HI', label: 'हिन्दी', flag: <CountryFlag code="hi" /> },
  { code: 'ar', short: 'AR', label: 'العربية', flag: <CountryFlag code="ar" /> },
];

declare global {
  interface Window {
    google?: {
      translate?: {
        TranslateElement?: new (
          options: {
            pageLanguage: string;
            includedLanguages: string;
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
  const found = LANGUAGES.find((l) => l.code === decodeURIComponent(match[1]));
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
 * LanguageSwitcher — Theme A Google Website Translator dropdown displaying
 * inline SVG country flags in front of each language, avoiding Windows emoji gaps.
 */
export default function LanguageSwitcher() {
  const [open, setOpen] = useState(false);
  const currentLang = useSyncExternalStore(
    subscribeLangCookie,
    getCookieLang,
    () => 'en',
  );
  const rootRef = useRef<HTMLDivElement | null>(null);
  const retryTimerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!window.googleTranslateElementInit) {
      window.googleTranslateElementInit = () => {
        const container = document.getElementById('google_translate_element');
        const TranslateElement = window.google?.translate?.TranslateElement;
        if (!container || !TranslateElement || container.childElementCount > 0) return;
        new TranslateElement(
          {
            pageLanguage: 'en',
            includedLanguages: LANGUAGES.map((l) => l.code).join(','),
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
    setGoogleTranslateCookie(code);
    notifyLangCookieChange();

    if (code === 'en') {
      const restored = dispatchGoogleCombo('en');
      if (!restored || document.documentElement.classList.contains('translated-ltr') || document.documentElement.classList.contains('translated-rtl')) {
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
      className="notranslate fixed right-0 top-1/2 z-50 -translate-y-1/2"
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
        aria-label={`Select language (current: ${activeOption.label})`}
        onClick={() => setOpen((v) => !v)}
        className="flex flex-col items-center gap-1 rounded-l-2xl border border-r-0 border-[#FECE04]/45 bg-[#0E2A23]/95 px-2 py-2.5 text-[11px] font-extrabold uppercase tracking-wider text-[#FFF8EB] shadow-[0_12px_28px_-6px_rgba(14,42,35,0.45)] backdrop-blur-md transition-all hover:border-[#FECE04] hover:pr-3 hover:text-[#FECE04] sm:px-2.5 sm:py-3"
      >
        {activeOption.flag}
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
          className="absolute right-[calc(100%+8px)] top-1/2 z-50 flex max-h-[75vh] w-56 -translate-y-1/2 flex-col overflow-hidden rounded-2xl border border-[#D4E8DA] bg-white p-1.5 shadow-[0_18px_40px_-10px_rgba(14,42,35,0.38)]"
        >
          <div className="shrink-0 border-b border-[#D4E8DA] px-2.5 py-1.5">
            <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#0B7A35]">
              Google Translate
            </span>
          </div>
          <div className="mt-1 space-y-0.5 overflow-y-auto">
            {LANGUAGES.map((lang) => {
              const selected = lang.code === currentLang;
              return (
                <button
                  key={lang.code}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => selectLanguage(lang.code)}
                  className={`flex w-full items-center justify-between gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs font-bold transition-colors ${
                    selected
                      ? 'bg-[#0B7A35] text-white'
                      : 'text-[#0E2A23] hover:bg-[#EFF8F1] hover:text-[#0B7A35]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    {lang.flag}
                    <span>{lang.label}</span>
                  </span>
                  <span
                    className={`text-[10px] font-extrabold uppercase ${
                      selected ? 'text-[#FECE04]' : 'text-[#2D5E46]/70'
                    }`}
                  >
                    {lang.short}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
