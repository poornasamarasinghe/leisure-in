'use client';

import React, { useId, useRef, useState } from 'react';
import DateRangePicker from '@/components/ui/DateRangePicker';
import {
  COUNTRY_CODES,
  CUSTOM_DESTINATION_OPTIONS,
  CUSTOM_DURATION_OPTIONS,
  focusFirstInvalid,
  formatDateRange,
  getWhatsAppPlaceholder,
  HOTEL_TIERS,
  TRAVEL_STYLES,
  validateChoice,
  validateCountryCode,
  validateDates,
  validateEmail,
  validateName,
  validateOptionalNotes,
  validateTravellers,
  validateWhatsAppNumber,
} from '@/lib/formValidation';

type EnquiryFields = {
  dates: string;
  customDuration: string;
  travellers: string;
  hotelTier: string;
  travelStyle: string;
  pickupLocation: string;
  name: string;
  email: string;
  countryCode: string;
  whatsapp: string;
  requirements: string;
};

type EnquiryField = keyof EnquiryFields | 'destinations';
type EnquiryErrors = Partial<Record<EnquiryField, string>>;

const INITIAL_FIELDS: EnquiryFields = {
  dates: '',
  customDuration: CUSTOM_DURATION_OPTIONS[1],
  travellers: '2',
  hotelTier: HOTEL_TIERS[1],
  travelStyle: TRAVEL_STYLES[0],
  pickupLocation: 'Colombo Airport (CMB) Both Ways',
  name: '',
  email: '',
  countryCode: COUNTRY_CODES[0].code,
  whatsapp: '',
  requirements: '',
};

const STANDARD_ORDER: EnquiryField[] = [
  'dates',
  'travellers',
  'hotelTier',
  'name',
  'email',
  'countryCode',
  'whatsapp',
  'requirements',
];

const CUSTOM_ORDER: EnquiryField[] = [
  'dates',
  'customDuration',
  'travellers',
  'travelStyle',
  'destinations',
  'hotelTier',
  'pickupLocation',
  'name',
  'email',
  'countryCode',
  'whatsapp',
  'requirements',
];

const PICKUP_OPTIONS = [
  'Colombo Airport (CMB) Both Ways',
  'Airport Arrival Pickup Only',
  'Colombo / Negombo Hotel Pickup',
  'Flexible / Will Confirm Later',
] as const;

function validateStandardField(
  field: keyof EnquiryFields,
  value: string,
  allFields: EnquiryFields,
): string | undefined {
  switch (field) {
    case 'dates':
      return validateDates(value, true);
    case 'customDuration':
      return validateChoice(value, CUSTOM_DURATION_OPTIONS, 'trip duration');
    case 'travellers':
      return validateTravellers(value);
    case 'hotelTier':
      return validateChoice(value, HOTEL_TIERS, 'hotel tier');
    case 'travelStyle':
      return validateChoice(value, TRAVEL_STYLES, 'travel style');
    case 'pickupLocation':
      return validateChoice(value, PICKUP_OPTIONS, 'pickup option');
    case 'name':
      return validateName(value);
    case 'email':
      return validateEmail(value);
    case 'countryCode':
      return validateCountryCode(value);
    case 'whatsapp':
      return validateWhatsAppNumber(value, allFields.countryCode);
    case 'requirements':
      return validateOptionalNotes(value);
  }
}

export default function TourEnquiryBox({
  tourTitle,
  priceFrom,
  isCustomTour = false,
}: {
  tourTitle: string;
  priceFrom: string;
  isCustomTour?: boolean;
}) {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [fields, setFields] = useState<EnquiryFields>(INITIAL_FIELDS);
  const safeFields: EnquiryFields = { ...INITIAL_FIELDS, ...fields };
  const [selectedDestinations, setSelectedDestinations] = useState<string[]>([]);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [touched, setTouched] = useState<Partial<Record<EnquiryField, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);

  const activeOrder = isCustomTour ? CUSTOM_ORDER : STANDARD_ORDER;

  const validateSingleField = (
    field: EnquiryField,
    nextFields: EnquiryFields,
    nextDests: string[],
  ): string | undefined => {
    if (field === 'destinations') {
      if (!isCustomTour) return undefined;
      return nextDests.length > 0
        ? undefined
        : 'Select at least 1 place you want to visit (or Recommend Best Route).';
    }
    return validateStandardField(field, nextFields[field], nextFields);
  };

  const updateField = (field: keyof EnquiryFields, value: string) => {
    const nextFields: EnquiryFields = { ...safeFields, [field]: value };
    setFields(nextFields);

    if (touched[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: validateStandardField(field, value, nextFields),
      }));
    }
    if (field === 'countryCode' && touched.whatsapp) {
      setErrors((prev) => ({
        ...prev,
        whatsapp: validateWhatsAppNumber(nextFields.whatsapp, value),
      }));
    }
  };

  const toggleDestination = (dest: string) => {
    setSelectedDestinations((prev) => {
      const next = prev.includes(dest)
        ? prev.filter((d) => d !== dest)
        : [...prev, dest];
      if (touched.destinations) {
        setErrors((errPrev) => ({
          ...errPrev,
          destinations: validateSingleField('destinations', safeFields, next),
        }));
      }
      return next;
    });
  };

  const handleBlur = (field: keyof EnquiryFields) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({
      ...prev,
      [field]: validateStandardField(field, safeFields[field], safeFields),
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: EnquiryErrors = {};
    const nextTouched: Partial<Record<EnquiryField, boolean>> = {};
    for (const key of activeOrder) {
      nextTouched[key] = true;
      const err = validateSingleField(key, safeFields, selectedDestinations);
      if (err) nextErrors[key] = err;
    }
    setTouched(nextTouched);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      focusFirstInvalid(formRef.current, nextErrors, activeOrder);
      return;
    }
    setSubmitted(true);
  };

  const resetForm = () => {
    setFields(INITIAL_FIELDS);
    setSelectedDestinations([]);
    setErrors({});
    setTouched({});
    setSubmitted(false);
  };

  const inputClass = (field: keyof EnquiryFields) =>
    `w-full rounded-xl border px-3.5 py-2.5 text-sm text-white placeholder:text-white/45 focus:outline-none ${
      errors[field]
        ? 'border-[#FFB4AB] bg-[#D0141B]/20 focus:border-[#FFB4AB]'
        : 'border-white/20 bg-white/10 focus:border-[#FECE04]'
    }`;

  const whatsappError = errors.countryCode || errors.whatsapp;

  return (
    <aside className="rounded-[24px] bg-[#0E2A23] p-6 text-[#FFF8EB] shadow-xl lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto lg:overscroll-contain [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-white/25">
      <div className="border-b border-white/15 pb-4">
        <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#FECE04]">
          {isCustomTour ? 'Custom Trip Planner' : 'Private Tour Enquiry'}
        </span>
        <p className="font-display mt-1 text-2xl font-extrabold text-white">
          {priceFrom}
        </p>
        <p className="text-xs text-[#FFF8EB]/75">
          {isCustomTour
            ? 'Tailored stops & preferred pace · bespoke quote within 24h'
            : 'Indicative starting rate · customised to your dates & hotel tier'}
        </p>
      </div>

      {submitted ? (
        <div className="mt-5 space-y-3 rounded-2xl border border-[#FECE04]/40 bg-white/10 p-4 text-sm">
          <p className="font-display font-extrabold text-[#FECE04]">
            {isCustomTour ? 'Custom Plan Request Received!' : 'Enquiry Received!'}
          </p>
          <p className="text-xs leading-relaxed text-[#FFF8EB]/90">
            Thank you, <strong>{safeFields.name.trim()}</strong>. Your{' '}
            {isCustomTour ? 'custom route request' : 'enquiry summary'} for{' '}
            <strong>{tourTitle}</strong> ({formatDateRange(safeFields.dates)}
            {isCustomTour ? ` · ${safeFields.customDuration}` : ''} ·{' '}
            {safeFields.travellers} travellers · {safeFields.hotelTier}) has been prepared
            with Email <strong>{safeFields.email.trim()}</strong> and WhatsApp{' '}
            <strong>
              {safeFields.countryCode} {safeFields.whatsapp.trim()}
            </strong>
            .
          </p>
          {isCustomTour && (
            <div className="space-y-1 rounded-xl border border-white/15 bg-black/20 px-3 py-2 text-xs text-[#FFF8EB]/85">
              <p>
                <strong className="text-[#FECE04]">Style &amp; Pickup:</strong>{' '}
                {safeFields.travelStyle} ({safeFields.pickupLocation})
              </p>
              <p>
                <strong className="text-[#FECE04]">Destinations:</strong>{' '}
                {selectedDestinations.join(', ')}
              </p>
            </div>
          )}
          {safeFields.requirements.trim() && (
            <p className="rounded-xl border border-white/15 bg-black/20 px-3 py-2 text-xs text-[#FFF8EB]/85">
              <strong className="text-[#FECE04]">Requirements:</strong>{' '}
              {safeFields.requirements.trim()}
            </p>
          )}
          <button
            type="button"
            onClick={resetForm}
            className="rounded-full bg-[#FECE04] px-4 py-2 text-xs font-extrabold text-[#0E2A23]"
          >
            Send Another Enquiry
          </button>
        </div>
      ) : (
        <form ref={formRef} noValidate className="mt-5 space-y-3.5" onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor={`${uid}-dates`}
              className="mb-1 block text-xs font-bold text-[#FFF8EB]/85"
            >
              Travel Dates <span className="text-[#FECE04]">*</span>
            </label>
            <DateRangePicker
              id={`${uid}-dates`}
              name="dates"
              value={safeFields.dates}
              onChange={(val) => updateField('dates', val)}
              onBlur={() => handleBlur('dates')}
              hasError={Boolean(errors.dates)}
              errorId={errors.dates ? `${uid}-dates-error` : undefined}
              tone="dark"
              placeholder="Choose arrival & return dates"
            />
            {errors.dates && (
              <p
                id={`${uid}-dates-error`}
                role="alert"
                className="mt-1 text-xs font-semibold text-[#FFB4AB]"
              >
                {errors.dates}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="min-w-0">
              <label
                htmlFor={`${uid}-travellers`}
                className="mb-1 block text-xs font-bold text-[#FFF8EB]/85"
              >
                Travellers <span className="text-[#FECE04]">*</span>
              </label>
              <input
                id={`${uid}-travellers`}
                name="travellers"
                type="number"
                inputMode="numeric"
                min={1}
                max={50}
                step={1}
                required
                value={safeFields.travellers}
                onChange={(e) => updateField('travellers', e.target.value)}
                onBlur={() => handleBlur('travellers')}
                aria-invalid={Boolean(errors.travellers)}
                aria-describedby={
                  errors.travellers ? `${uid}-travellers-error` : undefined
                }
                className={inputClass('travellers')}
              />
              {errors.travellers && (
                <p
                  id={`${uid}-travellers-error`}
                  role="alert"
                  className="mt-1 text-xs font-semibold text-[#FFB4AB]"
                >
                  {errors.travellers}
                </p>
              )}
            </div>

            <div className="min-w-0">
              <label
                htmlFor={`${uid}-tier`}
                className="mb-1 block text-xs font-bold text-[#FFF8EB]/85"
              >
                Hotel Tier
              </label>
              <select
                id={`${uid}-tier`}
                name="hotelTier"
                value={safeFields.hotelTier}
                onChange={(e) => updateField('hotelTier', e.target.value)}
                onBlur={() => handleBlur('hotelTier')}
                aria-invalid={Boolean(errors.hotelTier)}
                aria-describedby={errors.hotelTier ? `${uid}-tier-error` : undefined}
                className={`w-full max-w-full rounded-xl border px-3 py-2.5 text-sm text-white focus:outline-none ${
                  errors.hotelTier
                    ? 'border-[#FFB4AB] bg-[#153a30] focus:border-[#FFB4AB]'
                    : 'border-white/20 bg-[#153a30] focus:border-[#FECE04]'
                }`}
              >
                {HOTEL_TIERS.map((tier) => (
                  <option key={tier} value={tier}>
                    {tier}
                  </option>
                ))}
              </select>
              {errors.hotelTier && (
                <p
                  id={`${uid}-tier-error`}
                  role="alert"
                  className="mt-1 text-xs font-semibold text-[#FFB4AB]"
                >
                  {errors.hotelTier}
                </p>
              )}
            </div>
          </div>

          {isCustomTour && (
            <>
              <div className="min-w-0">
                <label
                  htmlFor={`${uid}-custom-duration`}
                  className="mb-1 block text-xs font-bold text-[#FFF8EB]/85"
                >
                  Preferred Duration <span className="text-[#FECE04]">*</span>
                </label>
                <select
                  id={`${uid}-custom-duration`}
                  name="customDuration"
                  value={safeFields.customDuration}
                  onChange={(e) => updateField('customDuration', e.target.value)}
                  onBlur={() => handleBlur('customDuration')}
                  aria-invalid={Boolean(errors.customDuration)}
                  className="w-full max-w-full rounded-xl border border-white/20 bg-[#153a30] px-3 py-2.5 text-sm text-white focus:border-[#FECE04] focus:outline-none"
                >
                  {CUSTOM_DURATION_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="min-w-0">
                <label
                  htmlFor={`${uid}-travel-style`}
                  className="mb-1 block text-xs font-bold text-[#FFF8EB]/85"
                >
                  Trip Focus &amp; Pace <span className="text-[#FECE04]">*</span>
                </label>
                <select
                  id={`${uid}-travel-style`}
                  name="travelStyle"
                  value={safeFields.travelStyle}
                  onChange={(e) => updateField('travelStyle', e.target.value)}
                  onBlur={() => handleBlur('travelStyle')}
                  aria-invalid={Boolean(errors.travelStyle)}
                  className="w-full max-w-full rounded-xl border border-white/20 bg-[#153a30] px-3 py-2.5 text-sm text-white focus:border-[#FECE04] focus:outline-none"
                >
                  {TRAVEL_STYLES.map((style) => (
                    <option key={style} value={style}>
                      {style}
                    </option>
                  ))}
                </select>
              </div>

              <div className="min-w-0">
                <span className="mb-1.5 block text-xs font-bold text-[#FFF8EB]/85">
                  Places You Want to Visit <span className="text-[#FECE04]">*</span>
                </span>
                <div
                  role="group"
                  aria-label="Places You Want to Visit"
                  className="flex flex-wrap gap-1.5"
                >
                  {CUSTOM_DESTINATION_OPTIONS.map((dest) => {
                    const checked = selectedDestinations.includes(dest);
                    return (
                      <button
                        key={dest}
                        type="button"
                        aria-pressed={checked}
                        onClick={() => toggleDestination(dest)}
                        className={`cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-bold transition-colors ${
                          checked
                            ? 'border-[#FECE04] bg-[#FECE04] text-[#0E2A23]'
                            : 'border-white/20 bg-white/10 text-[#FFF8EB]/90 hover:border-[#FECE04]/60'
                        }`}
                      >
                        {dest}
                      </button>
                    );
                  })}
                </div>
                {errors.destinations && (
                  <p
                    id={`${uid}-destinations-error`}
                    role="alert"
                    className="mt-1.5 text-xs font-semibold text-[#FFB4AB]"
                  >
                    {errors.destinations}
                  </p>
                )}
              </div>

              <div className="min-w-0">
                <label
                  htmlFor={`${uid}-pickup`}
                  className="mb-1 block text-xs font-bold text-[#FFF8EB]/85"
                >
                  Pickup &amp; Drop-Off
                </label>
                <select
                  id={`${uid}-pickup`}
                  name="pickupLocation"
                  value={safeFields.pickupLocation}
                  onChange={(e) => updateField('pickupLocation', e.target.value)}
                  onBlur={() => handleBlur('pickupLocation')}
                  className="w-full max-w-full rounded-xl border border-white/20 bg-[#153a30] px-3 py-2.5 text-sm text-white focus:border-[#FECE04] focus:outline-none"
                >
                  {PICKUP_OPTIONS.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
            </>
          )}

          <div>
            <label
              htmlFor={`${uid}-name`}
              className="mb-1 block text-xs font-bold text-[#FFF8EB]/85"
            >
              Your Name <span className="text-[#FECE04]">*</span>
            </label>
            <input
              id={`${uid}-name`}
              name="name"
              type="text"
              required
              maxLength={100}
              value={safeFields.name}
              onChange={(e) => updateField('name', e.target.value)}
              onBlur={() => handleBlur('name')}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? `${uid}-name-error` : undefined}
              placeholder="Full name"
              className={inputClass('name')}
            />
            {errors.name && (
              <p
                id={`${uid}-name-error`}
                role="alert"
                className="mt-1 text-xs font-semibold text-[#FFB4AB]"
              >
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={`${uid}-email`}
              className="mb-1 block text-xs font-bold text-[#FFF8EB]/85"
            >
              Email Address <span className="text-[#FECE04]">*</span>
            </label>
            <input
              id={`${uid}-email`}
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
              value={safeFields.email}
              onChange={(e) => updateField('email', e.target.value)}
              onBlur={() => handleBlur('email')}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? `${uid}-email-error` : undefined}
              placeholder="email@example.com"
              className={inputClass('email')}
            />
            {errors.email && (
              <p
                id={`${uid}-email-error`}
                role="alert"
                className="mt-1 text-xs font-semibold text-[#FFB4AB]"
              >
                {errors.email}
              </p>
            )}
          </div>

          <div className="min-w-0">
            <label
              htmlFor={`${uid}-whatsapp`}
              className="mb-1 block text-xs font-bold text-[#FFF8EB]/85"
            >
              WhatsApp Number <span className="text-[#FECE04]">*</span>
            </label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <select
                id={`${uid}-country-code`}
                name="countryCode"
                aria-label="WhatsApp country code"
                value={safeFields.countryCode}
                onChange={(e) => updateField('countryCode', e.target.value)}
                onBlur={() => handleBlur('countryCode')}
                aria-invalid={Boolean(errors.countryCode)}
                className={`w-full max-w-full rounded-xl border px-2.5 py-2.5 text-sm font-semibold text-white focus:outline-none sm:w-[132px] sm:shrink-0 ${
                  errors.countryCode
                    ? 'border-[#FFB4AB] bg-[#153a30] focus:border-[#FFB4AB]'
                    : 'border-white/20 bg-[#153a30] focus:border-[#FECE04]'
                }`}
              >
                {COUNTRY_CODES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.label}
                  </option>
                ))}
              </select>

              <input
                id={`${uid}-whatsapp`}
                name="whatsapp"
                type="tel"
                inputMode="tel"
                autoComplete="tel-national"
                required
                maxLength={20}
                value={safeFields.whatsapp}
                onChange={(e) => updateField('whatsapp', e.target.value)}
                onBlur={() => handleBlur('whatsapp')}
                aria-invalid={Boolean(errors.whatsapp)}
                aria-describedby={whatsappError ? `${uid}-whatsapp-error` : undefined}
                placeholder={getWhatsAppPlaceholder(safeFields.countryCode)}
                className={`${inputClass('whatsapp')} min-w-0 flex-1`}
              />
            </div>
            {whatsappError && (
              <p
                id={`${uid}-whatsapp-error`}
                role="alert"
                className="mt-1 text-xs font-semibold text-[#FFB4AB]"
              >
                {whatsappError}
              </p>
            )}
          </div>

          <div className="min-w-0">
            <label
              htmlFor={`${uid}-requirements`}
              className="mb-1 block text-xs font-bold text-[#FFF8EB]/85"
            >
              Other Requirements{' '}
              <span className="font-normal text-[#FFF8EB]/55">(Optional)</span>
            </label>
            <textarea
              id={`${uid}-requirements`}
              name="requirements"
              rows={3}
              maxLength={1500}
              value={safeFields.requirements}
              onChange={(e) => updateField('requirements', e.target.value)}
              onBlur={() => handleBlur('requirements')}
              aria-invalid={Boolean(errors.requirements)}
              aria-describedby={
                errors.requirements ? `${uid}-requirements-error` : undefined
              }
              placeholder="Any custom stops, dietary needs, accessibility requests, child seats, or hotel preferences..."
              className={`${inputClass('requirements')} resize-y`}
            />
            {errors.requirements && (
              <p
                id={`${uid}-requirements-error`}
                role="alert"
                className="mt-1 text-xs font-semibold text-[#FFB4AB]"
              >
                {errors.requirements}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="mt-2 w-full rounded-full bg-[#FECE04] py-3 font-display text-sm font-extrabold uppercase tracking-wide text-[#0E2A23] transition-transform hover:scale-[1.02]"
          >
            {isCustomTour ? 'Request Custom Route' : 'Enquire Now'}
          </button>
          <p className="text-center text-xs text-[#FFF8EB]/70">
            Or reach our planners directly via the Contact page
          </p>
        </form>
      )}
    </aside>
  );
}
