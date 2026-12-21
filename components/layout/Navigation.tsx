'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import CtaButton from '@/components/ui/CtaButton';
import { TOUR_PACKAGES } from '@/data/tours';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/tours', label: 'Tours' },
  { href: '/destinations', label: 'Destinations' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact' },
];

export default function Navigation({ overlay = false }: { overlay?: boolean }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileToursOpen, setMobileToursOpen] = useState(false);
  const [inHero, setInHero] = useState(overlay);

  useEffect(() => {
    if (!overlay) return;

    const checkHero = () => {
      const heroEl = document.querySelector('#home-hero section');
      if (!heroEl) {
        setInHero(window.scrollY < 560);
        return;
      }
      const rect = heroEl.getBoundingClientRect();
      setInHero(rect.bottom > 88);
    };

    const rafId = window.requestAnimationFrame(checkHero);
    window.addEventListener('scroll', checkHero, { passive: true });
    window.addEventListener('resize', checkHero, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', checkHero);
      window.removeEventListener('resize', checkHero);
    };
  }, [overlay]);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

  const transparentHeroHeader = overlay && inHero && !mobileOpen;

  return (
    <header
      className={
        overlay
          ? 'fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6'
          : 'sticky top-0 z-50 px-4 pt-4 sm:px-6'
      }
    >
      <div
        className={`mx-auto flex max-w-[1200px] items-center justify-between gap-2 rounded-full border px-4 py-2 transition-all duration-300 sm:gap-4 sm:px-5 ${
          transparentHeroHeader
            ? 'border-transparent bg-transparent shadow-none backdrop-blur-none'
            : 'shadow-[0_14px_40px_-10px_rgba(0,0,0,0.45)] backdrop-blur-xl'
        }`}
        style={
          transparentHeroHeader
            ? {
                backgroundColor: 'transparent',
                borderColor: 'transparent',
              }
            : {
                backgroundColor: 'rgba(7, 20, 16, 0.82)',
                borderColor: 'rgba(212, 175, 55, 0.25)',
              }
        }
      >
        <Link
          href="/"
          className="flex items-center no-underline"
          onClick={() => setMobileOpen(false)}
        >
          <Image
            src="/leisure in logo.png"
            alt="Leisure In Lanka Tours"
            width={175}
            height={61}
            priority
            className="h-10 w-auto max-w-[148px] object-contain sm:h-11 sm:max-w-none"
          />
        </Link>

        {/* Desktop links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`rounded-full px-3.5 py-2 text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? 'bg-white/10 text-[#E5C158]'
                    : 'text-[#F8F4EA]/90 hover:text-[#E5C158]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <div className="hidden sm:block">
            <CtaButton href="/contact" tone="yellow">
              Plan My Trip
            </CtaButton>
          </div>
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white lg:hidden"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            >
              {mobileOpen ? (
                <>
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </>
              ) : (
                <>
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h16" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="mx-auto mt-2 max-h-[calc(100dvh-96px)] max-w-[1200px] overflow-y-auto rounded-[20px] border p-4 shadow-2xl lg:hidden"
          style={{
            backgroundColor: 'rgba(14, 42, 35, 0.97)',
            borderColor: 'rgba(255, 248, 235, 0.2)',
          }}
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              if (item.href === '/tours') {
                return (
                  <div key={item.href} className="rounded-xl">
                    <button
                      type="button"
                      aria-expanded={mobileToursOpen}
                      aria-controls="mobile-tour-packages"
                      onClick={() => setMobileToursOpen((v) => !v)}
                      className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-base font-bold transition-colors ${
                        active || mobileToursOpen
                          ? 'bg-white/15 text-[#FECE04]'
                          : 'text-[#FFF8EB] hover:bg-white/10 hover:text-[#FECE04]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={`h-4 w-4 shrink-0 transition-transform ${
                          mobileToursOpen ? 'rotate-180 text-[#FECE04]' : ''
                        }`}
                      >
                        <path d="m5 7.5 5 5 5-5" />
                      </svg>
                    </button>

                    {mobileToursOpen && (
                      <div
                        id="mobile-tour-packages"
                        className="mt-1 ml-3 flex flex-col gap-1 border-l-2 border-[#FECE04]/45 pl-3"
                      >
                        <Link
                          href="/tours"
                          onClick={() => {
                            setMobileOpen(false);
                            setMobileToursOpen(false);
                          }}
                          className={`rounded-lg px-3 py-2 text-sm font-bold transition-colors ${
                            pathname === '/tours'
                              ? 'bg-white/10 text-[#FECE04]'
                              : 'text-[#FFF8EB]/90 hover:bg-white/10 hover:text-[#FECE04]'
                          }`}
                        >
                          All Tour Packages
                        </Link>
                        {TOUR_PACKAGES.map((pkg) => {
                          const pkgPath = `/tours/${pkg.slug}`;
                          return (
                            <Link
                              key={pkg.slug}
                              href={pkgPath}
                              onClick={() => {
                                setMobileOpen(false);
                                setMobileToursOpen(false);
                              }}
                              className={`rounded-lg px-3 py-2 text-sm font-semibold leading-snug transition-colors ${
                                pathname === pkgPath
                                  ? 'bg-white/10 text-[#FECE04]'
                                  : 'text-[#FFF8EB]/85 hover:bg-white/10 hover:text-[#FECE04]'
                              }`}
                            >
                              {pkg.title}
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setMobileOpen(false);
                    setMobileToursOpen(false);
                  }}
                  className={`rounded-xl px-4 py-3 text-base font-bold transition-colors ${
                    active
                      ? 'bg-white/15 text-[#FECE04]'
                      : 'text-[#FFF8EB] hover:bg-white/10 hover:text-[#FECE04]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-2">
              <CtaButton href="/contact" tone="yellow">
                Plan My Trip
              </CtaButton>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
