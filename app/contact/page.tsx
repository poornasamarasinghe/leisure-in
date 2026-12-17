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
          subtitle="Sample Contact Us page: Share your travel dates, group size, and favourite regions. Our Colombo planners respond within 24 hours with a tailored route."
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

              <div className="space-y-3">
                {[
                  {
                    label: 'WhatsApp (24/7 Sample)',
                    value: '+94 77 000 0000',
                    note: 'Fastest for quick itinerary ideas & live flight arrival updates',
                  },
                  {
                    label: 'Email (Sample)',
                    value: 'hello@leisureinlankatours.example',
                    note: 'Ideal for full multi-day round-tour quotes & hotel lists',
                  },
                  {
                    label: 'Colombo Office (Sample)',
                    value: 'No. 123 Galle Road, Colombo 03, Sri Lanka',
                    note: 'Mon–Sun · 08:00 – 20:00 IST (UTC+5:30)',
                  },
                ].map((info) => (
                  <div
                    key={info.label}
                    className="rounded-2xl border border-[#D4E8DA] bg-[#EFF8F1] p-4"
                  >
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#0B7A35]">
                      {info.label}
                    </p>
                    <p className="font-display mt-1 text-base font-extrabold text-[#0E2A23]">
                      {info.value}
                    </p>
                    <p className="mt-1 text-xs text-[#2D5E46]">{info.note}</p>
                  </div>
                ))}
              </div>

              {/* Map / Office Image Space */}
              <div className="h-[210px] overflow-hidden rounded-[22px] border border-[#D4E8DA]">
                <ImageSpace
                  src="/colombocity.webp"
                  label="Colombo City · Leisure In Lanka Tours"
                  sizes="(max-width: 1024px) 100vw, 460px"
                  ratio="16:10 · Map Slot"
                  tone="mist"
                  className="h-full w-full"
                />
              </div>

              <div className="rounded-2xl border border-[#D4E8DA] bg-white p-5">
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
