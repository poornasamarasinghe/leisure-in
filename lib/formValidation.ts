export const COUNTRY_CODES = [
  { code: '+94', label: 'Sri Lanka (+94)' },
  { code: '+44', label: 'United Kingdom (+44)' },
  { code: '+1', label: 'USA / Canada (+1)' },
  { code: '+61', label: 'Australia (+61)' },
  { code: '+49', label: 'Germany (+49)' },
  { code: '+33', label: 'France (+33)' },
  { code: '+31', label: 'Netherlands (+31)' },
  { code: '+41', label: 'Switzerland (+41)' },
  { code: '+39', label: 'Italy (+39)' },
  { code: '+34', label: 'Spain (+34)' },
  { code: '+91', label: 'India (+91)' },
  { code: '+971', label: 'UAE (+971)' },
  { code: '+65', label: 'Singapore (+65)' },
  { code: '+60', label: 'Malaysia (+60)' },
  { code: '+64', label: 'New Zealand (+64)' },
  { code: '+81', label: 'Japan (+81)' },
  { code: '+82', label: 'South Korea (+82)' },
  { code: '+86', label: 'China (+86)' },
] as const;

export const COUNTRY_CODE_VALUES = COUNTRY_CODES.map((c) => c.code);

export const HOTEL_TIERS = ['Comfort 3-Star', 'Boutique 4-Star', 'Luxury 5-Star'] as const;

export const CONTACT_PACKAGES = [
  'Custom Private Tour (Flexible · Custom Quote)',
  '5-Day Sri Lanka Highlights — Most Popular ($350 USD)',
  '7-Day Cultural Journey ($485 USD)',
  '10 to 14 Day Complete Sri Lanka ($980 USD · 14 Days)',
  'Southern Coast & Galle (5 Days · From $350 USD)',
  'Spice, Culture & Local Life (4 Days · From $280 USD)',
  'Family Adventure Tour (7–10 Days · $485 – $700 USD)',
  'Honeymoon Paradise Tour (7–10 Days · $485 – $700 USD)',
  'Adventure & Outdoors Tour (7 Days · From $485 USD)',
  'Ancient Kingdoms of the North (4–5 Days · $280 – $350 USD)',
  'Wildlife & Safari Special (5–7 Days · $350 – $485 USD)',
  'Tea Country Deep Dive (3–5 Days · $210 – $350 USD)',
] as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_CHARS_RE = /^\+?[\d\s().-]+$/;
const HAS_LETTER_RE = /\p{L}/u;

/** Validate a traveller's full name (2–100 chars, includes letters). */
export function validateName(value = ''): string | undefined {
  const trimmed = (value ?? '').trim();
  if (!trimmed) return 'Please enter your name.';
  if (trimmed.length < 2) return 'Name must be at least 2 characters.';
  if (trimmed.length > 100) return 'Name must be 100 characters or fewer.';
  if (!HAS_LETTER_RE.test(trimmed)) return 'Please enter a valid name using letters.';
  return undefined;
}

/** Validate a required email address. */
export function validateEmail(value = ''): string | undefined {
  const trimmed = (value ?? '').trim();
  if (!trimmed) return 'Please enter your email address.';
  if (!EMAIL_RE.test(trimmed) || trimmed.length > 254) {
    return 'Please enter a valid email address (e.g. name@example.com).';
  }
  return undefined;
}

/** Validate a selected WhatsApp country calling code. */
export function validateCountryCode(value = ''): string | undefined {
  if (!COUNTRY_CODE_VALUES.includes(value as (typeof COUNTRY_CODE_VALUES)[number])) {
    return 'Please select a valid country code.';
  }
  return undefined;
}

/** Validate a WhatsApp number against the chosen country code (E.164 rules). */
export function validateWhatsAppNumber(
  localNumber = '',
  countryCode = '+94',
): string | undefined {
  const trimmed = (localNumber ?? '').trim();
  if (!trimmed) return 'Please enter your WhatsApp number.';
  if (!PHONE_CHARS_RE.test(trimmed)) {
    return 'Use digits only (spaces, dashes, or parentheses are allowed).';
  }

  const codeDigits = countryCode.replace(/\D/g, '');
  let digits = trimmed.replace(/\D/g, '');

  if (trimmed.startsWith('+')) {
    if (!digits.startsWith(codeDigits)) {
      return `Number starts with a different code than selected (${countryCode}).`;
    }
    digits = digits.slice(codeDigits.length);
  }

  // Normalize leading trunk 0 for national entry (e.g. 077 123 4567 -> 771234567)
  const nationalDigits = digits.replace(/^0+/, '');
  if (!nationalDigits) return 'Please enter a valid WhatsApp number.';

  if (countryCode === '+94' && nationalDigits.length !== 9) {
    return 'Sri Lanka (+94) WhatsApp numbers should be 9 digits (e.g. 77 123 4567).';
  }

  const totalE164Digits = codeDigits.length + nationalDigits.length;
  if (nationalDigits.length < 6 || totalE164Digits < 8 || totalE164Digits > 15) {
    return `Enter a valid WhatsApp number for ${countryCode} (6–13 digits).`;
  }
  return undefined;
}

/** Validate either an email address or a phone/WhatsApp number (7–15 digits). */
export function validateContact(value = ''): string | undefined {
  const trimmed = (value ?? '').trim();
  if (!trimmed) return 'Please enter an email address or WhatsApp number.';

  if (trimmed.includes('@')) {
    if (!EMAIL_RE.test(trimmed) || trimmed.length > 254) {
      return 'Please enter a valid email address (e.g. name@example.com).';
    }
    return undefined;
  }

  if (!PHONE_CHARS_RE.test(trimmed)) {
    return 'Enter a valid email or phone/WhatsApp number (e.g. +94 77 000 0000).';
  }
  const digits = trimmed.replace(/\D/g, '');
  if (digits.length < 7 || digits.length > 15) {
    return 'Phone/WhatsApp number must contain 7 to 15 digits.';
  }
  return undefined;
}

/** Validate traveller count as an integer between 1 and 50. */
export function validateTravellers(value = ''): string | undefined {
  const trimmed = (value ?? '').trim();
  if (!trimmed) return 'Enter number of travellers (1–50).';
  const num = Number(trimmed);
  if (!Number.isInteger(num) || num < 1 || num > 50) {
    return 'Travellers must be a whole number between 1 and 50.';
  }
  return undefined;
}

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const SHORT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** Return local calendar date as YYYY-MM-DD. */
export function toIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Parse a YYYY-MM-DD string into a local Date, or null if invalid. */
export function parseIsoDate(iso: string): Date | null {
  if (!ISO_DATE_RE.test(iso)) return null;
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) return null;
  return dt;
}

/** Parse a stored date or range string ("YYYY-MM-DD" or "YYYY-MM-DD..YYYY-MM-DD"). */
export function parseDateRangeValue(value = ''): { start: string; end: string } {
  const trimmed = (value ?? '').trim();
  if (!trimmed) return { start: '', end: '' };
  const [start = '', end = ''] = trimmed.split('..');
  return { start, end };
}

/** Format a YYYY-MM-DD string like "12 Jan 2027". */
export function formatIsoDate(iso: string): string {
  const dt = parseIsoDate(iso);
  if (!dt) return iso;
  return `${dt.getDate()} ${SHORT_MONTHS[dt.getMonth()]} ${dt.getFullYear()}`;
}

/** Format a date range string for display in inputs and confirmations. */
export function formatDateRange(value = ''): string {
  const { start, end } = parseDateRangeValue(value);
  if (!start) return '';
  if (!end || end === start) return formatIsoDate(start);
  const s = parseIsoDate(start);
  const e = parseIsoDate(end);
  if (s && e) {
    const days = Math.round((e.getTime() - s.getTime()) / 86_400_000) + 1;
    return `${formatIsoDate(start)} – ${formatIsoDate(end)} (${days}d)`;
  }
  return `${formatIsoDate(start)} – ${formatIsoDate(end)}`;
}

/** Validate a calendar date or range ("YYYY-MM-DD" or "YYYY-MM-DD..YYYY-MM-DD"). */
export function validateDates(value = '', required = false): string | undefined {
  const trimmed = (value ?? '').trim();
  if (!trimmed) {
    return required ? 'Please choose your travel dates from the calendar.' : undefined;
  }
  const { start, end } = parseDateRangeValue(trimmed);
  const startDate = parseIsoDate(start);
  if (!startDate) return 'Please select a valid arrival date from the calendar.';

  const today = toIsoDate(new Date());
  if (start < today) return 'Arrival date cannot be in the past.';

  if (end) {
    const endDate = parseIsoDate(end);
    if (!endDate) return 'Please select a valid departure date from the calendar.';
    if (end < start) return 'Departure date must be on or after the arrival date.';
  }
  return undefined;
}

/** Validate trip notes / message length. */
export function validateMessage(value = '', minLength = 10): string | undefined {
  const trimmed = (value ?? '').trim();
  if (!trimmed) return 'Please share a few details about your trip.';
  if (trimmed.length < minLength) {
    return `Please write at least ${minLength} characters (${trimmed.length}/${minLength}).`;
  }
  if (trimmed.length > 1500) return 'Message must be 1,500 characters or fewer.';
  return undefined;
}

/** Validate that a select choice belongs to the expected list. */
export function validateChoice(
  value: string,
  allowed: readonly string[],
  label: string,
): string | undefined {
  if (!allowed.includes(value)) return `Please select a valid ${label}.`;
  return undefined;
}

/** Move focus to the first invalid field matching `order` after failed submit. */
export function focusFirstInvalid(
  form: HTMLFormElement | null,
  errors: Record<string, string | undefined>,
  order: readonly string[],
) {
  if (!form) return;
  const firstKey = order.find((key) => Boolean(errors[key]));
  if (!firstKey) return;
  const el = form.elements.namedItem(firstKey);
  if (el && 'focus' in el && typeof el.focus === 'function') {
    el.focus();
  }
}
