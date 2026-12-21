import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

export default function Footer() {
  return (
    <footer
      className="mt-16 rounded-t-[28px] text-[#FFF8EB]"
      style={{
        background: 'linear-gradient(155deg, var(--color-ink) 0%, #094524 100%)',
      }}
    >
      <div className="mx-auto max-w-[1200px] px-6 py-14 sm:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand summary */}
          <div className="space-y-4 lg:col-span-6">
            <Image
              src="/leisure in logo.png"
              alt="Leisure In Lanka Tours"
              width={195}
              height={68}
              className="h-12 w-auto object-contain"
            />
            <p className="max-w-sm text-sm leading-relaxed text-[#FFF8EB]/80">
              Warm, locally guided private round tours, safaris, hill-country train rides,
              and coastal escapes crafted around your pace.
            </p>
            <div className="space-y-1.5 text-xs text-[#FFF8EB]/75">
              <p>
                WhatsApp:{' '}
                <a
                  href="https://wa.me/94770000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#FFF8EB]/95 underline decoration-[#FECE04]/60 underline-offset-4 transition-colors hover:text-[#FECE04]"
                >
                  +94 77 000 0000
                </a>
              </p>
              <p>
                Email:{' '}
                <a
                  href="mailto:hello@leisureinlankatours.com"
                  className="font-semibold text-[#FFF8EB]/95 underline decoration-[#FECE04]/60 underline-offset-4 transition-colors hover:text-[#FECE04]"
                >
                  hello@leisureinlankatours.com
                </a>
              </p>
              <p>Colombo · Sri Lanka</p>
            </div>
          </div>

          {/* Explore & Information links */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-6">
            <div>
              <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.18em] text-[#FECE04]">
                Explore
              </p>
              <ul className="space-y-2.5 text-sm font-semibold">
                <li>
                  <Link href="/" className="text-[#FFF8EB]/90 transition-colors hover:text-[#FECE04]">
                    Homepage
                  </Link>
                </li>
                <li>
                  <Link href="/tours" className="text-[#FFF8EB]/90 transition-colors hover:text-[#FECE04]">
                    All Tour Packages
                  </Link>
                </li>
                <li>
                  <Link href="/destinations" className="text-[#FFF8EB]/90 transition-colors hover:text-[#FECE04]">
                    Destinations
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="text-[#FFF8EB]/90 transition-colors hover:text-[#FECE04]">
                    About Us
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.18em] text-[#FECE04]">
                Information
              </p>
              <ul className="space-y-2.5 text-sm font-semibold">
                <li>
                  <Link href="/contact" className="text-[#FFF8EB]/90 transition-colors hover:text-[#FECE04]">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href="/faqs" className="text-[#FFF8EB]/90 transition-colors hover:text-[#FECE04]">
                    FAQs
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy-policy"
                    className="text-[#FFF8EB]/90 transition-colors hover:text-[#FECE04]"
                  >
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 text-xs text-[#FFF8EB]/65 sm:flex-row sm:items-center">
          <p>© 2026 Leisure In Lanka Tours. Private Sri Lanka tours &amp; custom packages.</p>
          <p>Handcrafted island itineraries with licensed local driver-guides.</p>
        </div>
      </div>
    </footer>
  );
}
