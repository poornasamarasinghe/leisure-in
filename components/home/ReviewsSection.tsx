'use client';

import React, { useCallback, useEffect, useState } from 'react';
import QuoteDeck from '@/components/home/QuoteDeck';
import ReviewForm from '@/components/home/ReviewForm';
import { fetchLeisureReviews, type LeisureReview } from '@/lib/supabase/reviews';

/**
 * ReviewsSection — coordinates live read-only review fetching from
 * `public.leisure_reviews` and refreshes QuoteDeck after each submission.
 */
export default function ReviewsSection() {
  const [reviews, setReviews] = useState<LeisureReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadReviews = useCallback(async () => {
    try {
      const data = await fetchLeisureReviews();
      setReviews(data);
      setError(null);
    } catch (err) {
      setError(
        err instanceof Error && err.message
          ? err.message
          : 'Unable to load guest reviews right now.',
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetchLeisureReviews()
      .then((data) => {
        if (!active) return;
        setReviews(data);
        setError(null);
      })
      .catch((err) => {
        if (!active) return;
        setError(
          err instanceof Error && err.message
            ? err.message
            : 'Unable to load guest reviews right now.',
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const newestId = reviews[0]?.id ?? 'empty';

  return (
    <div>
      <QuoteDeck
        key={newestId}
        reviews={reviews}
        loading={loading}
        error={error}
        onRetry={() => {
          setLoading(true);
          void loadReviews();
        }}
      />

      <ReviewForm onSubmitted={loadReviews} />
    </div>
  );
}
