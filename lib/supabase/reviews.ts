import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export interface LeisureReview {
  id: string;
  name: string;
  review: string;
  image_url: string | null;
  created_at: string;
  image_size_bytes: number | null;
  image_path: string | null;
}

export const MAX_REVIEW_IMAGE_BYTES = 1024 * 1024; // 1 MB

export const ALLOWED_REVIEW_IMAGE_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
] as const;

const ALLOWED_EXTENSIONS_RE = /\.(jpe?g|png|webp)$/i;
const HAS_LETTER_RE = /\p{L}/u;

let cachedClient: SupabaseClient | null = null;

function getSupabaseEnv(): { url: string; publishableKey: string } {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();

  if (!url || !publishableKey) {
    throw new Error(
      'Supabase configuration is missing. Please check your environment settings.',
    );
  }

  return { url, publishableKey };
}

/** Shared read-only Supabase client configured strictly from public env vars. */
export function getSupabaseClient(): SupabaseClient {
  if (!cachedClient) {
    const { url, publishableKey } = getSupabaseEnv();
    cachedClient = createClient(url, publishableKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });
  }
  return cachedClient;
}

/** Validate visitor display name (required, trimmed 2..100 chars, contains letters). */
export function validateReviewName(raw = ''): string | undefined {
  const trimmed = raw.trim();
  if (!trimmed) return 'Please enter your name.';
  if (trimmed.length < 2) return 'Name must be at least 2 characters.';
  if (trimmed.length > 100) return 'Name must be 100 characters or fewer.';
  if (!HAS_LETTER_RE.test(trimmed)) return 'Please enter a valid name using letters.';
  return undefined;
}

/** Validate visitor review text (required, trimmed 3..1500 chars). */
export function validateReviewText(raw = ''): string | undefined {
  const trimmed = raw.trim();
  if (!trimmed) return 'Please write a short review of your trip.';
  if (trimmed.length < 3) return 'Please write at least 3 characters.';
  if (trimmed.length > 1500) return 'Review must be 1,500 characters or fewer.';
  return undefined;
}

/** Validate optional image file for allowed type (JPEG/PNG/WebP) and <= 1 MB size. */
export function validateReviewImage(file: File | null): string | undefined {
  if (!file) return undefined;

  const mimeOk = ALLOWED_REVIEW_IMAGE_TYPES.includes(
    file.type as (typeof ALLOWED_REVIEW_IMAGE_TYPES)[number],
  );
  const extOk = ALLOWED_EXTENSIONS_RE.test(file.name);

  if (!mimeOk || !extOk) {
    return 'Please upload a valid JPEG, PNG, or WebP image.';
  }

  if (file.size <= 0) {
    return 'The selected image file is empty.';
  }

  if (file.size > MAX_REVIEW_IMAGE_BYTES) {
    const sizeMb = (file.size / (1024 * 1024)).toFixed(2);
    return `Image size must be 1 MB or smaller (selected file is ${sizeMb} MB).`;
  }

  return undefined;
}

/**
 * Fetch all Leisure In guest reviews from `public.leisure_reviews`
 * ordered newest first using public read-only SELECT access.
 */
export async function fetchLeisureReviews(): Promise<LeisureReview[]> {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from('leisure_reviews')
    .select('id, name, review, image_url, created_at, image_size_bytes, image_path')
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(error.message || 'Could not load guest reviews.');
  }

  return (data ?? []) as LeisureReview[];
}

export interface SubmitReviewResult {
  success: boolean;
  message?: string;
  review?: LeisureReview;
}

/**
 * Submit a Leisure In review via the existing `manage-review-upload` Edge Function.
 * Uses multipart FormData without setting a manual Content-Type header.
 */
export async function submitLeisureReview(params: {
  name: string;
  review: string;
  image?: File | null;
}): Promise<SubmitReviewResult> {
  const cleanName = params.name.trim();
  const cleanReview = params.review.trim();
  const image = params.image ?? null;

  const nameErr = validateReviewName(cleanName);
  if (nameErr) throw new Error(nameErr);

  const reviewErr = validateReviewText(cleanReview);
  if (reviewErr) throw new Error(reviewErr);

  const imageErr = validateReviewImage(image);
  if (imageErr) throw new Error(imageErr);

  const { url, publishableKey } = getSupabaseEnv();

  const formData = new FormData();
  formData.append('site', 'leisure');
  formData.append('name', cleanName);
  formData.append('review', cleanReview);

  if (image) {
    formData.append('image', image);
  }

  const response = await fetch(`${url}/functions/v1/manage-review-upload`, {
    method: 'POST',
    headers: {
      apikey: publishableKey,
    },
    body: formData,
  });

  let payload: Record<string, unknown> | null = null;
  try {
    payload = (await response.json()) as Record<string, unknown>;
  } catch {
    payload = null;
  }

  if (!response.ok || !payload?.success) {
    const serverMsg =
      (typeof payload?.message === 'string' && payload.message) ||
      (typeof payload?.error === 'string' && payload.error) ||
      'Review submission failed. Please try again.';
    throw new Error(serverMsg);
  }

  return payload as unknown as SubmitReviewResult;
}
