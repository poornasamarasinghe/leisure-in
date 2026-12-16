'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useState } from 'react';
import CtaButton from '@/components/ui/CtaButton';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/tours', label: 'Tours' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact' },
];

export default function Navigation({ overlay = false }: { overlay?: boolean }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={
        overlay
          ? 'fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6'
          : 'sticky top-0 z-50 px-4 pt-4 sm:px-6'
      }
    >
      <div
        className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 rounded-[20px] border px-4 py-2.5 shadow-lg backdrop-blur-md"
        style={{
          backgroundColor: 'rgba(14, 42, 35, 0.92)',
          borderColor: 'rgba(255, 248, 235, 0.2)',
        }}
      >
        <Link
          href="/"
          className="flex items-center no-underline"
          onClick={() => setMobileOpen(false)}
        >
          <span className="inline-flex items-center rounded-xl bg-white/95 px-2.5 py-1 shadow-sm">
            <Image
              src="/leisure in logo.webp"
              alt="Leisure In Lanka Tours"
              width={160}
              height={54}
              priority
              className="h-9 w-auto object-contain sm:h-10"
            />
          </span>
        </Link>

        {/* Desktop links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-[14px] border border-white/15 bg-white/[0.04] p-1 lg:flex"
        >
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`rounded-[10px] px-3.5 py-2 text-sm font-bold transition-colors ${
                  active
                    ? 'bg-white/15 text-[#FECE04]'
                    : 'text-[#FFF8EB] hover:bg-white/10 hover:text-[#FECE04]'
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
          className="mx-auto mt-2 max-w-[1200px] rounded-[20px] border p-4 shadow-2xl lg:hidden"
          style={{
            backgroundColor: 'rgba(14, 42, 35, 0.97)',
            borderColor: 'rgba(255, 248, 235, 0.2)',
          }}
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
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
