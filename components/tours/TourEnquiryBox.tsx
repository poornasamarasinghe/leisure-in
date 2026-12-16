'use client';

import React, { useState } from 'react';

export default function TourEnquiryBox({
  tourTitle,
  priceFrom,
}: {
  tourTitle: string;
  priceFrom: string;
}) {
  const [submitted, setSubmitted] = useState(false);

  return (
    <aside className="sticky top-24 rounded-[24px] bg-[#0E2A23] p-6 text-[#FFF8EB] shadow-xl">
      <div className="border-b border-white/15 pb-4">
        <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#FECE04]">
          Private Tour Enquiry
        </span>
        <p className="font-display mt-1 text-2xl font-extrabold text-white">
          {priceFrom}
        </p>
        <p className="text-xs text-[#FFF8EB]/75">
          Sample indicative rate · customised to your dates &amp; hotel tier
        </p>
      </div>

      {submitted ? (
        <div className="mt-5 space-y-3 rounded-2xl border border-[#FECE04]/40 bg-white/10 p-4 text-sm">
          <p className="font-display font-extrabold text-[#FECE04]">
            Sample Enquiry Received!
          </p>
          <p className="text-xs leading-relaxed text-[#FFF8EB]/90">
            This is a static wireframe preview for <strong>{tourTitle}</strong>. In
            production, this sends directly to your WhatsApp &amp; booking inbox.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="rounded-full bg-[#FECE04] px-4 py-2 text-xs font-extrabold text-[#0E2A23]"
          >
            Send Another Sample Enquiry
          </button>
        </div>
      ) : (
        <form
          className="mt-5 space-y-3.5"
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
        >
          <div>
            <label className="mb-1 block text-xs font-bold text-[#FFF8EB]/85">
              Travel Dates
            </label>
            <input
              type="text"
              required
              placeholder="e.g. 12–20 Jan 2027"
              className="w-full rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-white/45 focus:border-[#FECE04] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-bold text-[#FFF8EB]/85">
                Travellers
              </label>
              <input
                type="number"
                min={1}
                defaultValue={2}
                className="w-full rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 text-sm text-white focus:border-[#FECE04] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-[#FFF8EB]/85">
                Hotel Tier
              </label>
              <select
                defaultValue="Boutique 4-Star"
                className="w-full rounded-xl border border-white/20 bg-[#153a30] px-3 py-2.5 text-sm text-white focus:border-[#FECE04] focus:outline-none"
              >
                <option>Comfort 3-Star</option>
                <option>Boutique 4-Star</option>
                <option>Luxury 5-Star</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-[#FFF8EB]/85">
              Your Name
            </label>
            <input
              type="text"
              required
              placeholder="Full name"
              className="w-full rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-white/45 focus:border-[#FECE04] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-[#FFF8EB]/85">
              Email or WhatsApp
            </label>
            <input
              type="text"
              required
              placeholder="+44 7700 000000 / email"
              className="w-full rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-white/45 focus:border-[#FECE04] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="mt-2 w-full rounded-full bg-[#FECE04] py-3 font-display text-sm font-extrabold uppercase tracking-wide text-[#0E2A23] transition-transform hover:scale-[1.02]"
          >
            Enquire Now
          </button>
          <p className="text-center text-xs text-[#FFF8EB]/70">
            or chat directly via WhatsApp (sample link)
          </p>
        </form>
      )}
    </aside>
  );
}
