'use client';

import React, { useMemo, useState } from 'react';
import {
  FEATURED_DESTINATIONS,
  TOUR_CATEGORIES,
  TOUR_PACKAGES,
} from '@/data/tours';
import TourCard from './TourCard';

type DurationFilter = 'all' | '5' | '7' | '14' | 'custom';

/**
 * ToursExplorer — interactive search, category pills, duration presets,
 * and destination filters for all curated Sri Lanka packages.
 */
export default function ToursExplorer() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<(typeof TOUR_CATEGORIES)[number]>('All Tours');
  const [durationFilter, setDurationFilter] = useState<DurationFilter>('all');
  const [destination, setDestination] = useState<string>('All');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return TOUR_PACKAGES.filter((tour) => {
      const catMatch = category === 'All Tours' || tour.category === category;
      const durMatch =
        durationFilter === 'all' ||
        (durationFilter === 'custom' && tour.daysCount === 0) ||
        (durationFilter === '5' && tour.maxDays > 0 && tour.minDays <= 5 && tour.maxDays >= 5) ||
        (durationFilter === '7' && tour.maxDays > 0 && tour.minDays <= 7 && tour.maxDays >= 7) ||
        (durationFilter === '14' && tour.maxDays >= 14);
      const destMatch =
        destination === 'All' ||
        tour.destinations.some((d) => d.toLowerCase() === destination.toLowerCase());
      const textMatch =
        !q ||
        tour.title.toLowerCase().includes(q) ||
        tour.region.toLowerCase().includes(q) ||
        tour.subtitle.toLowerCase().includes(q) ||
        tour.destinations.some((d) => d.toLowerCase().includes(q));
      return catMatch && durMatch && destMatch && textMatch;
    });
  }, [search, category, durationFilter, destination]);

  const resetAll = () => {
    setSearch('');
    setCategory('All Tours');
    setDurationFilter('all');
    setDestination('All');
  };

  return (
    <section className="mx-auto max-w-[1200px] px-5 py-10 sm:px-8">
      {/* Package Price Highlights Bar */}
      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: '5 Days', price: '$350 USD', value: '5' as const, note: 'Highlights & Coastal routes' },
          { label: '7 Days', price: '$485 USD', value: '7' as const, note: 'Cultural & Adventure tours' },
          { label: '14 Days', price: '$980 USD', value: '14' as const, note: 'Complete Sri Lanka loop' },
          { label: 'Customize', price: 'Custom Quote', value: 'custom' as const, note: 'Tailored to your interests' },
        ].map((tier) => {
          const active = durationFilter === tier.value;
          return (
            <button
              key={tier.label}
              type="button"
              onClick={() => setDurationFilter(active ? 'all' : tier.value)}
              className={`rounded-2xl border p-4 text-left transition-all ${
                active
                  ? 'border-[#0B7A35] bg-[#0E2A23] text-white shadow-md'
                  : 'border-[#D4E8DA] bg-white text-[#0E2A23] hover:border-[#0B7A35]'
              }`}
            >
              <span
                className={`block text-[11px] font-extrabold uppercase tracking-wider ${
                  active ? 'text-[#FECE04]' : 'text-[#0B7A35]'
                }`}
              >
                {tier.label}
              </span>
              <span className="font-display mt-1 block text-xl font-extrabold">
                {tier.price}
              </span>
              <span className={`mt-0.5 block text-xs ${active ? 'text-[#FFF8EB]/80' : 'text-[#2D5E46]'}`}>
                {tier.note}
              </span>
            </button>
          );
        })}
      </div>

      {/* Search + Category + Destination Filter Bar */}
      <div className="space-y-4 rounded-[24px] border border-[#D4E8DA] bg-[#EFF8F1] p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter tour packages">
            {TOUR_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(cat)}
                  className={`rounded-full border px-4 py-2 text-xs font-extrabold uppercase tracking-wider transition-all ${
                    active
                      ? 'border-[#0B7A35] bg-[#0B7A35] text-white shadow-sm'
                      : 'border-[#D4E8DA] bg-white text-[#0B7A35] hover:border-[#0B7A35]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <label htmlFor="tour-search" className="sr-only">
              Search tour packages
            </label>
            <input
              id="tour-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Sigiriya, Ella, Mirissa..."
              className="w-full rounded-full border border-[#D4E8DA] bg-white px-4 py-2.5 text-sm font-medium text-[#0E2A23] placeholder:text-[#2D5E46]/60 focus:border-[#0B7A35] focus:outline-none"
            />
          </div>
        </div>

        {/* Destination chips */}
        <div className="flex flex-wrap items-center gap-2 border-t border-[#D4E8DA] pt-4">
          <span className="mr-1 text-[11px] font-extrabold uppercase tracking-wider text-[#2D5E46]">
            Destinations:
          </span>
          <button
            type="button"
            onClick={() => setDestination('All')}
            className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
              destination === 'All'
                ? 'bg-[#FECE04] text-[#0E2A23]'
                : 'bg-white text-[#2D5E46] hover:bg-white/80'
            }`}
          >
            All Destinations
          </button>
          {FEATURED_DESTINATIONS.map((dest) => {
            const active = destination === dest;
            return (
              <button
                key={dest}
                type="button"
                onClick={() => setDestination(active ? 'All' : dest)}
                className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                  active
                    ? 'bg-[#FECE04] text-[#0E2A23]'
                    : 'bg-white text-[#2D5E46] hover:text-[#0B7A35]'
                }`}
              >
                {dest}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold uppercase tracking-wider text-[#2D5E46]">
          <span>
            Showing {filtered.length} of {TOUR_PACKAGES.length} customizable packages
          </span>
          {(search || category !== 'All Tours' || durationFilter !== 'all' || destination !== 'All') && (
            <button
              type="button"
              onClick={resetAll}
              className="text-[#0B7A35] underline"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length > 0 ? (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((tour) => (
            <TourCard key={tour.slug} tour={tour} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-[24px] border border-[#D4E8DA] bg-[#EFF8F1] p-12 text-center">
          <h2 className="font-display text-2xl font-extrabold text-[#0E2A23]">
            No matching packages found
          </h2>
          <p className="mt-2 text-sm text-[#2D5E46]">
            Every route can also be customized—reset filters or send us your preferred stops.
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="mt-5 rounded-full bg-[#FECE04] px-6 py-2.5 text-sm font-extrabold text-[#0E2A23]"
          >
            Reset Filters
          </button>
        </div>
      )}
    </section>
  );
}
