import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { InstagramIcon, TikTokIcon, TripAdvisorIcon } from '@/components/ui/SocialIcons';

const TOUR_LINKS = [
  { label: '5-Day Highlights', href: '/tours/5-day-sri-lanka-highlights' },
  { label: '7-Day Cultural Journey', href: '/tours/7-day-cultural-journey' },
  { label: '10–14 Day Complete', href: '/tours/10-to-14-day-complete-sri-lanka' },
  { label: 'Custom Private Tour', href: '/tours/custom-private-tour' },
];

const EXPLORE_LINKS = [
  { label: 'Homepage', href: '/' },
  { label: 'All Tour Packages', href: '/tours' },
  { label: 'Destinations', href: '/destinations' },
  { label: 'About Us', href: '/about' },
];

const CARE_LINKS = [
  { label: 'Contact Us', href: '/contact' },
  { label: 'FAQs', href: '/faqs' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
];

export default function Footer() {
  return (
    <footer
      className="relative mt-8 overflow-hidden rounded-t-[32px] border-t border-[#FECE04]/25 text-[#FFF8EB] sm:mt-10"
      style={{
        background:
          'radial-gradient(circle at 88% 8%, rgba(254, 206, 4, 0.08) 0%, transparent 40%), linear-gradient(160deg, #061813 0%, #0B2A21 52%, #071E17 100%)',
      }}
    >
      {/* Subtle architectural top hairline gleam */}
      <div
        aria-hidden="true"
        className="pointer-events-none mx-auto h-px w-2/3 max-w-2xl bg-gradient-to-r from-transparent via-[#FECE04]/55 to-transparent"
      />

      <div className="mx-auto max-w-[1200px] px-6 pt-10 pb-8 sm:px-10 sm:pt-12">
        {/* Top Editorial Band: Brand Mark + Bespoke Promise */}
        <div className="flex flex-col items-center justify-between gap-8 border-b border-white/10 pb-10 text-center lg:flex-row lg:items-end lg:text-left">
          <div className="flex flex-col items-center space-y-4 lg:items-start">
            <Link href="/" aria-label="Leisure In Lanka Tours homepage" className="inline-block">
              <Image
                src="/leisure in logo.png"
                alt="Leisure In Lanka Tours"
                width={205}
                height={72}
                className="h-13 w-auto object-contain"
              />
            </Link>
            <p className="max-w-md text-sm leading-relaxed text-[#FFF8EB]/75">
              Bespoke private journeys across Sri Lanka—curated stays, licensed local
              chauffeur-guides, and effortless island hospitality crafted around your pace.
            </p>
          </div>

          {/* Right: Refined Social Pill Suite */}
          <div className="flex flex-col items-center gap-3 lg:items-end">
            <span className="text-[10px] font-extrabold uppercase tracking-[0.24em] text-[#FECE04]/85">
              Follow Our Island Journeys
            </span>
            <div className="flex flex-wrap items-center justify-center gap-2.5 lg:justify-end">
              <a
                href="https://www.instagram.com/leisureinlankatour"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-[#FFF8EB]/90 transition-all hover:border-[#FECE04]/60 hover:bg-white/[0.09] hover:text-[#FECE04]"
              >
                <InstagramIcon className="h-3.5 w-3.5 text-[#FECE04]" />
                <span>@leisureinlankatour</span>
              </a>
              <a
                href="https://www.tiktok.com/@indika.karunadasa"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-[#FFF8EB]/90 transition-all hover:border-[#FECE04]/60 hover:bg-white/[0.09] hover:text-[#FECE04]"
              >
                <TikTokIcon className="h-3.5 w-3.5 text-[#FECE04]" />
                <span>@indika.karunadasa</span>
              </a>
              <a
                href="https://www.tiktok.com/@indikakarunadasa7"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-[#FFF8EB]/90 transition-all hover:border-[#FECE04]/60 hover:bg-white/[0.09] hover:text-[#FECE04]"
              >
                <TikTokIcon className="h-3.5 w-3.5 text-[#FECE04]" />
                <span>@indikakarunadasa7</span>
              </a>
              <a
                href="https://www.tripadvisor.co.uk/Attraction_Review-g293962-d18979948-Reviews-Leisure_in_Lanka_Tours-Colombo_Western_Province.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-[#FFF8EB]/90 transition-all hover:border-[#FECE04]/60 hover:bg-white/[0.09] hover:text-[#FECE04]"
              >
                <TripAdvisorIcon className="h-4 w-4 text-[#FECE04]" />
                <span>TripAdvisor</span>
              </a>
            </div>
          </div>
        </div>

        {/* Middle Architectural Grid: Concierge + Signature Tours + Explore + Guest Care */}
        <div className="grid gap-10 py-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Private Concierge */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#FECE04]">
              Private Concierge
            </p>
            <div className="divide-y divide-white/10 border-y border-white/10">
              <div className="flex flex-wrap items-center justify-between gap-2 py-3">
                <span className="text-xs font-medium uppercase tracking-wider text-[#FFF8EB]/60">
                  Direct Phone
                </span>
                <a
                  href="tel:+94777861705"
                  className="font-display text-sm font-bold tracking-wide text-[#FFF8EB] transition-colors hover:text-[#FECE04]"
                >
                  +94 77 786 1705
                </a>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 py-3">
                <span className="text-xs font-medium uppercase tracking-wider text-[#FFF8EB]/60">
                  WhatsApp 24/7
                </span>
                <a
                  href="https://wa.me/94777861705"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display text-sm font-bold tracking-wide text-[#FFF8EB] transition-colors hover:text-[#FECE04]"
                >
                  +94 77 786 1705
                </a>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 py-3">
                <span className="text-xs font-medium uppercase tracking-wider text-[#FFF8EB]/60">
                  Email Desk
                </span>
                <a
                  href="mailto:leisureinlankatours@gmail.com"
                  className="break-all text-sm font-semibold text-[#FFF8EB] transition-colors hover:text-[#FECE04]"
                >
                  leisureinlankatours@gmail.com
                </a>
              </div>
              <div className="flex flex-wrap items-start justify-between gap-2 py-3">
                <span className="text-xs font-medium uppercase tracking-wider text-[#FFF8EB]/60">
                  Address
                </span>
                <address className="text-right text-sm font-semibold not-italic leading-snug text-[#FFF8EB]/95">
                  No.167/03, Kalawila Road,
                  <br />
                  Galhena, Beruwala
                </address>
              </div>
            </div>
            <p className="text-xs tracking-wide text-[#FFF8EB]/60">
              Beruwala, Sri Lanka · Private Chauffeur Operations Island-Wide
            </p>
          </div>

          {/* Signature Tours */}
          <div className="min-w-0 lg:col-span-3">
            <p className="mb-4 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#FECE04]">
              Signature Journeys
            </p>
            <ul className="space-y-3 text-sm">
              {TOUR_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-medium text-[#FFF8EB]/85 transition-colors hover:text-[#FECE04]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore */}
          <div className="min-w-0 lg:col-span-2">
            <p className="mb-4 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#FECE04]">
              Explore
            </p>
            <ul className="space-y-3 text-sm">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-medium text-[#FFF8EB]/85 transition-colors hover:text-[#FECE04]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Guest Care */}
          <div className="min-w-0 lg:col-span-2">
            <p className="mb-4 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#FECE04]">
              Guest Care
            </p>
            <ul className="space-y-3 text-sm">
              {CARE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-medium text-[#FFF8EB]/85 transition-colors hover:text-[#FECE04]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Refined Bottom Colophon */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center text-xs tracking-wide text-[#FFF8EB]/55 sm:flex-row sm:text-left">
          <p>© 2026 Leisure In Lanka Tours. All rights reserved.</p>
          <p className="text-[#FFF8EB]/65">
            Tailor-Made Sri Lanka Round Tours · Licensed Chauffeur-Guides
          </p>
        </div>
      </div>
    </footer>
  );
}
