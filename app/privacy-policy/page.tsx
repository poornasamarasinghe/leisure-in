import type { Metadata } from 'next';
import React from 'react';
import PageFrame from '@/components/layout/PageFrame';
import PageHeader from '@/components/ui/PageHeader';
import CtaButton from '@/components/ui/CtaButton';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Sample Privacy Policy for Leisure In Lanka Tours explaining how enquiry and booking information is handled.',
};

const POLICY_SECTIONS = [
  {
    title: '1. Information We Collect (Sample)',
    body: 'When you submit a tour enquiry, contact form, or WhatsApp message, we collect only the details needed to plan your Sri Lanka itinerary—such as your name, email address or phone number, travel dates, group size, and hotel or dietary preferences.',
  },
  {
    title: '2. How We Use Your Details',
    body: 'Your contact details are used solely to prepare custom tour quotes, confirm hotel and safari reservations, coordinate airport pickups with your assigned driver-guide, and answer pre-trip questions.',
  },
  {
    title: '3. Sharing With Local Partners',
    body: 'We share necessary guest names and arrival schedules only with trusted accommodation providers, national park safari operators, and rail ticketing partners directly involved in your confirmed booking. We never sell or rent traveller data.',
  },
  {
    title: '4. Cookies & Website Analytics',
    body: 'Sample policy clause: This wireframe preview stores zero tracking cookies. In production, essential cookies and privacy-friendly analytics may be used to understand popular tour routes and improve site speed.',
  },
  {
    title: '5. Data Retention & Your Rights',
    body: 'You may request access to, correction of, or deletion of your enquiry records at any time by contacting our privacy coordinator via our Contact page or sample email.',
  },
];

export default function PrivacyPolicyPage() {
  return (
    <PageFrame>
      <main>
        <PageHeader
          eyebrow="Legal & Trust"
          title="PRIVACY"
          accentWord="POLICY"
          subtitle="Sample Privacy Policy text for Leisure In Lanka Tours. Replace with your final legal wording before launch."
        />

        <section className="mx-auto max-w-[900px] px-5 py-10 sm:px-8">
          <div className="rounded-[24px] border border-[#D4E8DA] bg-white p-6 shadow-sm sm:p-10">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#0B7A35]">
              Last updated · December 2026 (Sample Draft)
            </p>

            <div className="mt-6 space-y-8">
              {POLICY_SECTIONS.map((sec) => (
                <article
                  key={sec.title}
                  className="border-b border-[#D4E8DA] pb-6 last:border-b-0 last:pb-0"
                >
                  <h2 className="font-display text-xl font-extrabold text-[#0E2A23]">
                    {sec.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#2D5E46] sm:text-base">
                    {sec.body}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#EFF8F1] p-6">
              <div>
                <h3 className="font-display text-lg font-extrabold text-[#0E2A23]">
                  Questions about your data?
                </h3>
                <p className="text-sm text-[#2D5E46]">
                  Contact our Colombo team anytime for clarification.
                </p>
              </div>
              <CtaButton href="/contact" tone="green">
                Contact Us
              </CtaButton>
            </div>
          </div>
        </section>
      </main>
    </PageFrame>
  );
}
