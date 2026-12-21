'use client';

import React, { useMemo, useState } from 'react';
import {
  FEATURED_DESTINATIONS,
  TOUR_CATEGORIES,
  TOUR_PACKAGES,
} from '@/data/tours';
import TourCard from './TourCard';

/**
 * ToursExplorer — clean editorial search, category pills, and destination filters
 * placed directly on the page canvas without heavy filter container boxes.
 */
export default function ToursExplorer() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<(typeof TOUR_CATEGORIES)[number]>('All Tours');
  const [destination, setDestination] = useState<string>('All');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return TOUR_PACKAGES.filter((tour) => {
      const catMatch = category === 'All Tours' || tour.category === category;
      const destMatch =
        destination === 'All' ||
        tour.destinations.some((d) => d.toLowerCase() === destination.toLowerCase());
      const textMatch =
        !q ||
        tour.title.toLowerCase().includes(q) ||
        tour.region.toLowerCase().includes(q) ||
        tour.subtitle.toLowerCase().includes(q) ||
        tour.destinations.some((d) => d.toLowerCase().includes(q));
      return catMatch && destMatch && textMatch;
    });
  }, [search, category, destination]);

  const resetAll = () => {
    setSearch('');
    setCategory('All Tours');
    setDestination('All');
  };

  return (
    <section className="mx-auto max-w-[1200px] px-5 py-10 sm:px-8">
      {/* Editorial Filter Bar (hairline dividers, no enclosing box) */}
      <div className="space-y-4 border-b border-[#D4E8DA] pb-6">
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
                      ? 'border-[#0B7A35] bg-[#0B7A35] text-white'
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
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="mr-1 text-[11px] font-extrabold uppercase tracking-wider text-[#2D5E46]">
            Destinations:
          </span>
          <button
            type="button"
            onClick={() => setDestination('All')}
            className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
              destination === 'All'
                ? 'bg-[#FECE04] text-[#0E2A23]'
                : 'bg-[#EFF8F1] text-[#2D5E46] hover:text-[#0B7A35]'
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
                    : 'bg-[#EFF8F1] text-[#2D5E46] hover:text-[#0B7A35]'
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
          {(search || category !== 'All Tours' || destination !== 'All') && (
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
        <div className="mt-10 grid gap-x-8 gap-y-10 md:grid-cols-2">
          {filtered.map((tour) => (
            <TourCard key={tour.slug} tour={tour} />
          ))}
        </div>
      ) : (
        <div className="mt-10 border-b border-[#D4E8DA] py-12 text-center">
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
