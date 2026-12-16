'use client';

import React, { useState } from 'react';

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="rounded-[24px] border border-[#0B7A35]/30 bg-[#EFF8F1] p-8 text-center">
        <span className="inline-block rounded-full bg-[#FECE04] px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-[#0E2A23]">
          Sample Confirmation
        </span>
        <h3 className="font-display mt-4 text-2xl font-extrabold text-[#0E2A23]">
          Thank you! Your trip enquiry is ready.
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#2D5E46]">
          This is a dummy contact form preview. When connected to your backend or
          WhatsApp webhook, enquiries will route directly to your team.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 rounded-full bg-[#0B7A35] px-6 py-2.5 text-sm font-extrabold text-white"
        >
          Reset Sample Form
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="space-y-4 rounded-[24px] border border-[#D4E8DA] bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-[#0E2A23]">
            Your Name
          </label>
          <input
            id="c-name"
            type="text"
            required
            placeholder="e.g. Alex Morgan"
            className="w-full rounded-xl border border-[#D4E8DA] bg-[#EFF8F1]/50 px-4 py-3 text-sm text-[#0E2A23] focus:border-[#0B7A35] focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="c-contact" className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-[#0E2A23]">
            Email or WhatsApp
          </label>
          <input
            id="c-contact"
            type="text"
            required
            placeholder="email@example.com or +44..."
            className="w-full rounded-xl border border-[#D4E8DA] bg-[#EFF8F1]/50 px-4 py-3 text-sm text-[#0E2A23] focus:border-[#0B7A35] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="c-dates" className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-[#0E2A23]">
            Arrival Month / Dates
          </label>
          <input
            id="c-dates"
            type="text"
            placeholder="e.g. Feb 2027 · 8 days"
            className="w-full rounded-xl border border-[#D4E8DA] bg-[#EFF8F1]/50 px-4 py-3 text-sm text-[#0E2A23] focus:border-[#0B7A35] focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="c-guests" className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-[#0E2A23]">
            Travellers
          </label>
          <input
            id="c-guests"
            type="number"
            min={1}
            defaultValue={2}
            className="w-full rounded-xl border border-[#D4E8DA] bg-[#EFF8F1]/50 px-4 py-3 text-sm text-[#0E2A23] focus:border-[#0B7A35] focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="c-style" className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-[#0E2A23]">
            Preferred Package
          </label>
          <select
            id="c-style"
            defaultValue="Custom Tailor-Made Tour"
            className="w-full rounded-xl border border-[#D4E8DA] bg-[#EFF8F1]/50 px-3 py-3 text-sm text-[#0E2A23] focus:border-[#0B7A35] focus:bg-white focus:outline-none"
          >
            <option>Custom Tailor-Made Tour</option>
            <option>5-Day Essence Tour ($350 USD)</option>
            <option>7-Day Classic Tour ($485 USD)</option>
            <option>9-Day Sri Lanka Highlights Programme</option>
            <option>14-Day Grand Odyssey ($980 USD)</option>
            <option>Yala Wildlife Trail / Day Tour</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="c-message" className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-[#0E2A23]">
          Trip Notes &amp; Must-See Places
        </label>
        <textarea
          id="c-message"
          rows={4}
          placeholder="Tell us about your ideal pace, hotel preferences, or destinations..."
          className="w-full rounded-xl border border-[#D4E8DA] bg-[#EFF8F1]/50 px-4 py-3 text-sm text-[#0E2A23] focus:border-[#0B7A35] focus:bg-white focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-full bg-[#FECE04] py-3.5 font-display text-sm font-extrabold uppercase tracking-wide text-[#0E2A23] shadow-sm transition-transform hover:scale-[1.01]"
      >
        Send Trip Enquiry
      </button>
    </form>
  );
}
