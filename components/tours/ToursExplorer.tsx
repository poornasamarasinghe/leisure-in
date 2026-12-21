import React from 'react';
import { TOUR_PACKAGES } from '@/data/tours';
import TourCard from './TourCard';

/**
 * ToursExplorer — clean responsive package grid displaying all curated
 * Sri Lanka tour packages directly beneath the page header.
 */
export default function ToursExplorer() {
  return (
    <section className="mx-auto max-w-[1200px] px-5 py-10 sm:px-8 sm:py-12">
      <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2">
        {TOUR_PACKAGES.map((tour) => (
          <TourCard key={tour.slug} tour={tour} />
        ))}
      </div>
    </section>
  );
}
