import type { Metadata } from 'next';
import Link from 'next/link';
import React from 'react';
import PageFrame from '@/components/layout/PageFrame';
import PageHeader from '@/components/ui/PageHeader';
import SectionTag from '@/components/ui/SectionTag';
import ImageSpace from '@/components/ui/ImageSpace';
import ContactForm from '@/components/contact/ContactForm';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Plan your Sri Lanka journey with Leisure In Lanka Tours via our trip enquiry form, WhatsApp, phone, or email.',
};

export default function ContactPage() {
  return (
    <PageFrame>
      <main>
        <PageHeader
          eyebrow="Plan My Trip"
          title="LET’S SHAPE YOUR"
          accentWord="SRI LANKA TRIP"
          subtitle="Share your travel dates, group size, and favourite regions. Our Colombo planners respond within 24 hours with a tailored route."
          imageSrc="/bentota1.webp"
          imageLabel="Contact Hero · Friendly Local Concierge"
          imageTone="ocean"
        />

        <section className="mx-auto max-w-[1200px] px-5 py-10 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="min-w-0 space-y-6 lg:col-span-7">
              <SectionTag label="Trip Enquiry Form" />
              <h2 className="font-display text-3xl font-extrabold uppercase text-[#0B7A35]">
                Tell Us About Your Trip
              </h2>
              <ContactForm />
            </div>

            <div className="min-w-0 space-y-6 lg:col-span-5">
              <SectionTag label="Direct Channels" />
              <h2 className="font-display text-3xl font-extrabold uppercase text-[#0E2A23]">
                Reach Us Directly
              </h2>

              <div className="divide-y divide-[#D4E8DA] border-y border-[#D4E8DA]">
                <div className="py-4">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#0B7A35]">
                    WhatsApp · 24/7 Support
                  </p>
                  <a
                    href="https://wa.me/94770000000"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display mt-1 inline-block text-base font-extrabold text-[#0E2A23] underline decoration-[#FECE04] underline-offset-4 hover:text-[#0B7A35]"
                  >
                    +94 77 000 0000
                  </a>
                  <p className="mt-1 text-xs text-[#2D5E46]">
                    Fastest for quick itinerary ideas &amp; live flight arrival updates
                  </p>
                </div>

                <div className="py-4">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#0B7A35]">
                    Email
                  </p>
                  <a
                    href="mailto:hello@leisureinlankatours.com"
                    className="font-display mt-1 inline-block text-base font-extrabold text-[#0E2A23] underline decoration-[#FECE04] underline-offset-4 hover:text-[#0B7A35]"
                  >
                    hello@leisureinlankatours.com
                  </a>
                  <p className="mt-1 text-xs text-[#2D5E46]">
                    Ideal for full multi-day round-tour quotes &amp; hotel lists
                  </p>
                </div>

                <div className="py-4">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#0B7A35]">
                    Colombo Office
                  </p>
                  <p className="font-display mt-1 text-base font-extrabold text-[#0E2A23]">
                    No. 123 Galle Road, Colombo 03, Sri Lanka
                  </p>
                  <p className="mt-1 text-xs text-[#2D5E46]">
                    Mon–Sun · 08:00 – 20:00 IST (UTC+5:30)
                  </p>
                </div>
              </div>

              {/* Colombo Photo */}
              <div className="h-[210px] overflow-hidden rounded-2xl">
                <ImageSpace
                  src="/colombocity.webp"
                  label="Colombo City · Leisure In Lanka Tours"
                  sizes="(max-width: 1024px) 100vw, 460px"
                  ratio="16:10 · Map Slot"
                  tone="mist"
                  className="h-full w-full"
                />
              </div>

              <div className="border-t border-[#D4E8DA] pt-5">
                <p className="text-sm font-bold text-[#0E2A23]">
                  Have a quick question about visas, tipping, or seasons?
                </p>
                <Link
                  href="/faqs"
                  className="mt-2 inline-block text-sm font-extrabold text-[#0B7A35] underline"
                >
                  Read our Frequently Asked Questions →
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </PageFrame>
  );
}
