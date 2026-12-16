import type { Metadata } from 'next';
import React from 'react';
import PageFrame from '@/components/layout/PageFrame';
import PageHeader from '@/components/ui/PageHeader';
import FaqExplorer from '@/components/faqs/FaqExplorer';
import CtaButton from '@/components/ui/CtaButton';

export const metadata: Metadata = {
  title: 'FAQs',
  description:
    'Frequently asked questions about booking private Sri Lanka tours, driver-guides, seasons, visas, and payments.',
};

export default function FaqsPage() {
  return (
    <PageFrame>
      <main>
        <PageHeader
          eyebrow="Helpful Answers"
          title="FREQUENTLY ASKED"
          accentWord="QUESTIONS"
          subtitle="Sample FAQs: Quick answers on planning your Sri Lanka tour, private driver-guides, seasons, packing, and bookings."
          imageSrc="/anton-lecock-TPtaNsBOW9Q-unsplash.webp"
          imageLabel="FAQs Header · Scenic Train & Island Map"
          imageTone="forest"
        />

        <FaqExplorer />

        <section className="mx-auto max-w-[960px] px-5 pt-4 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-[24px] bg-[#0E2A23] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#FECE04]">
                Still Have Questions?
              </p>
              <h2 className="font-display mt-1.5 text-2xl font-extrabold">
                Chat with our local planners
              </h2>
              <p className="mt-1 text-sm text-[#FFF8EB]/80">
                Sample text: We are happy to clarify routes, child-friendly stays, or
                airport transfer timings.
              </p>
            </div>
            <CtaButton href="/contact" tone="yellow">
              Ask a Question
            </CtaButton>
          </div>
        </section>
      </main>
    </PageFrame>
  );
}
