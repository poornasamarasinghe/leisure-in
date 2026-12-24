'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  MAX_REVIEW_IMAGE_BYTES,
  submitLeisureReview,
  validateReviewImage,
  validateReviewName,
  validateReviewText,
} from '@/lib/supabase/reviews';

type FieldErrors = {
  name?: string;
  review?: string;
  image?: string;
};

interface ReviewFormProps {
  onSubmitted: () => Promise<void> | void;
}

export default function ReviewForm({ onSubmitted }: ReviewFormProps) {
  const [name, setName] = useState('');
  const [review, setReview] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const submittingRef = useRef(false);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const clearSelectedImage = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    setImageFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    setErrors((prev) => {
      const next = { ...prev };
      delete next.image;
      return next;
    });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSubmitSuccess(null);
    setSubmitError(null);

    const file = e.target.files?.[0] ?? null;
    if (!file) {
      clearSelectedImage();
      return;
    }

    const imgErr = validateReviewImage(file);
    if (imgErr) {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
      setImageFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      setErrors((prev) => ({ ...prev, image: imgErr }));
      return;
    }

    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setImageFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setErrors((prev) => {
      const next = { ...prev };
      delete next.image;
      return next;
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submittingRef.current || submitting) return;

    setSubmitError(null);
    setSubmitSuccess(null);

    const trimmedName = name.trim();
    const trimmedReview = review.trim();

    const nextErrors: FieldErrors = {
      name: validateReviewName(trimmedName),
      review: validateReviewText(trimmedReview),
      image: validateReviewImage(imageFile),
    };

    if (nextErrors.name || nextErrors.review || nextErrors.image) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    submittingRef.current = true;
    setSubmitting(true);

    try {
      await submitLeisureReview({
        name: trimmedName,
        review: trimmedReview,
        image: imageFile,
      });

      setName('');
      setReview('');
      clearSelectedImage();
      setSubmitSuccess('Thank you! Your Sri Lanka travel story is now live above.');
      await onSubmitted();
    } catch (err) {
      const message =
        err instanceof Error && err.message
          ? err.message
          : 'Could not submit your review. Please try again.';
      setSubmitError(message);
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto mt-12 w-full max-w-[660px] rounded-[24px] border border-[#E3DED3] bg-white p-6 shadow-sm sm:p-8">
      <div className="text-center sm:text-left">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8F6F22]">
          Share Your Story
        </p>
        <h3 className="font-display mt-1 text-2xl font-medium text-[#0B221C] sm:text-3xl">
          Travelled with us recently?
        </h3>
        <p className="mt-1 text-xs text-[#466357] sm:text-sm">
          Leave a quick note or favourite photo from your Sri Lanka journey.
        </p>
      </div>

      {submitSuccess && (
        <div
          role="status"
          aria-live="polite"
          className="mt-5 rounded-xl border border-[#0B7A35]/30 bg-[#EFF8F1] px-4 py-3 text-xs font-semibold text-[#0B221C] sm:text-sm"
        >
          {submitSuccess}
        </div>
      )}

      {submitError && (
        <div
          role="alert"
          aria-live="assertive"
          className="mt-5 rounded-xl border border-[#D0141B]/35 bg-[#FEF2F2] px-4 py-3 text-xs font-semibold text-[#991B1B] sm:text-sm"
        >
          {submitError}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
        <div>
          <label
            htmlFor="review-name"
            className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-[#0E2A23]"
          >
            Your Name *
          </label>
          <input
            id="review-name"
            type="text"
            value={name}
            disabled={submitting}
            onChange={(e) => {
              const val = e.target.value;
              setName(val);
              setSubmitSuccess(null);
              if (errors.name) {
                setErrors((prev) => ({ ...prev, name: validateReviewName(val) }));
              }
            }}
            onBlur={() =>
              setErrors((prev) => ({ ...prev, name: validateReviewName(name) }))
            }
            placeholder="e.g. Sarah & Mark H."
            maxLength={100}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'review-name-error' : undefined}
            className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#0B221C] placeholder:text-[#466357]/55 focus:bg-white focus:outline-none disabled:opacity-60 ${
              errors.name
                ? 'border-[#D0141B] bg-[#FEF2F2]'
                : 'border-[#E3DED3] bg-[#FCFBF8] focus:border-[#124C36]'
            }`}
          />
          {errors.name && (
            <p id="review-name-error" role="alert" className="mt-1.5 text-xs font-semibold text-[#D0141B]">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="review-text"
            className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-[#0E2A23]"
          >
            Your Review *
          </label>
          <textarea
            id="review-text"
            rows={3}
            value={review}
            disabled={submitting}
            onChange={(e) => {
              const val = e.target.value;
              setReview(val);
              setSubmitSuccess(null);
              if (errors.review) {
                setErrors((prev) => ({ ...prev, review: validateReviewText(val) }));
              }
            }}
            onBlur={() =>
              setErrors((prev) => ({ ...prev, review: validateReviewText(review) }))
            }
            placeholder="Tell future guests about your driver-guide, destinations, or favourite moments..."
            maxLength={1500}
            aria-invalid={Boolean(errors.review)}
            aria-describedby={errors.review ? 'review-text-error' : undefined}
            className={`w-full resize-y rounded-xl border px-3.5 py-2.5 text-sm text-[#0B221C] placeholder:text-[#466357]/55 focus:bg-white focus:outline-none disabled:opacity-60 ${
              errors.review
                ? 'border-[#D0141B] bg-[#FEF2F2]'
                : 'border-[#E3DED3] bg-[#FCFBF8] focus:border-[#124C36]'
            }`}
          />
          {errors.review && (
            <p id="review-text-error" role="alert" className="mt-1.5 text-xs font-semibold text-[#D0141B]">
              {errors.review}
            </p>
          )}
        </div>

        <div>
          <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-2">
            <label
              htmlFor="review-image"
              className="block text-xs font-extrabold uppercase tracking-wider text-[#0E2A23]"
            >
              Trip Photo <span className="font-normal text-[#466357]">(Optional · Max 1 MB)</span>
            </label>
            <span className="text-[11px] text-[#466357]">JPEG, PNG, or WebP</span>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              ref={fileInputRef}
              id="review-image"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              disabled={submitting}
              onChange={handleImageChange}
              aria-invalid={Boolean(errors.image)}
              aria-describedby={errors.image ? 'review-image-error' : undefined}
              className="block w-full cursor-pointer rounded-xl border border-dashed border-[#D4AF37]/55 bg-[#FCFBF8] px-3 py-2 text-xs text-[#0B221C] file:mr-3 file:cursor-pointer file:rounded-full file:border-0 file:bg-[#0B221C] file:px-3.5 file:py-1.5 file:text-[11px] file:font-semibold file:text-[#E5C158] hover:border-[#D4AF37] disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>

          {errors.image && (
            <p id="review-image-error" role="alert" className="mt-1.5 text-xs font-semibold text-[#D0141B]">
              {errors.image}
            </p>
          )}

          {imageFile && previewUrl && (
            <div className="mt-3 flex items-center gap-3 rounded-xl border border-[#E3DED3] bg-[#FCFBF8] p-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={previewUrl}
                alt="Selected trip photo preview"
                className="h-12 w-12 shrink-0 rounded-lg object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold text-[#0B221C]">
                  {imageFile.name}
                </p>
                <p className="text-[11px] text-[#466357]">
                  {(imageFile.size / 1024).toFixed(0)} KB · Ready (max{' '}
                  {Math.round(MAX_REVIEW_IMAGE_BYTES / 1024)} KB)
                </p>
              </div>
              <button
                type="button"
                disabled={submitting}
                onClick={clearSelectedImage}
                className="shrink-0 cursor-pointer rounded-full border border-[#E3DED3] bg-white px-3 py-1 text-[11px] font-semibold text-[#0B221C] transition-colors hover:border-[#D0141B] hover:text-[#D0141B] disabled:opacity-50"
              >
                Remove
              </button>
            </div>
          )}
        </div>

        <div className="pt-1 flex justify-end">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0B221C] px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#E5C158] shadow-sm transition-all hover:bg-[#124C36] disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
          >
            {submitting ? (
              <>
                <span
                  aria-hidden="true"
                  className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-[#E5C158] border-t-transparent"
                />
                <span>{imageFile ? 'Uploading & Publishing...' : 'Publishing Review...'}</span>
              </>
            ) : (
              <span>Publish Review →</span>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
