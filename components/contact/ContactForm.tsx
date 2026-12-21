'use client';

import React, { useRef, useState } from 'react';
import DateRangePicker from '@/components/ui/DateRangePicker';
import {
  CONTACT_PACKAGES,
  COUNTRY_CODES,
  focusFirstInvalid,
  formatDateRange,
  getWhatsAppPlaceholder,
  validateChoice,
  validateCountryCode,
  validateDates,
  validateEmail,
  validateMessage,
  validateName,
  validateTravellers,
  validateWhatsAppNumber,
} from '@/lib/formValidation';

type ContactFields = {
  name: string;
  email: string;
  countryCode: string;
  whatsapp: string;
  dates: string;
  guests: string;
  packageName: string;
  message: string;
};

type ContactField = keyof ContactFields;
type ContactErrors = Partial<Record<ContactField, string>>;

const INITIAL_FIELDS: ContactFields = {
  name: '',
  email: '',
  countryCode: COUNTRY_CODES[0].code,
  whatsapp: '',
  dates: '',
  guests: '2',
  packageName: CONTACT_PACKAGES[0],
  message: '',
};

const FIELD_ORDER: ContactField[] = [
  'name',
  'email',
  'countryCode',
  'whatsapp',
  'dates',
  'guests',
  'packageName',
  'message',
];

function validateField(
  field: ContactField,
  value: string,
  allFields: ContactFields,
): string | undefined {
  switch (field) {
    case 'name':
      return validateName(value);
    case 'email':
      return validateEmail(value);
    case 'countryCode':
      return validateCountryCode(value);
    case 'whatsapp':
      return validateWhatsAppNumber(value, allFields.countryCode);
    case 'dates':
      return validateDates(value, false);
    case 'guests':
      return validateTravellers(value);
    case 'packageName':
      return validateChoice(value, CONTACT_PACKAGES, 'package');
    case 'message':
      return validateMessage(value, 10);
  }
}

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [fields, setFields] = useState<ContactFields>(INITIAL_FIELDS);
  const safeFields: ContactFields = { ...INITIAL_FIELDS, ...fields };
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);

  const updateField = (field: ContactField, value: string) => {
    const nextFields = { ...safeFields, [field]: value };
    setFields(nextFields);
    setErrors((prev) => {
      const next = { ...prev };
      if (touched[field]) {
        next[field] = validateField(field, value, nextFields);
      }
      if (field === 'countryCode' && touched.whatsapp) {
        next.whatsapp = validateWhatsAppNumber(nextFields.whatsapp, value);
      }
      return next;
    });
  };

  const handleBlur = (field: ContactField) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({
      ...prev,
      [field]: validateField(field, safeFields[field], safeFields),
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: ContactErrors = {};
    const nextTouched: Partial<Record<ContactField, boolean>> = {};
    for (const key of FIELD_ORDER) {
      nextTouched[key] = true;
      const err = validateField(key, safeFields[key], safeFields);
      if (err) nextErrors[key] = err;
    }
    setTouched(nextTouched);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      focusFirstInvalid(formRef.current, nextErrors, FIELD_ORDER);
      return;
    }
    setSubmitted(true);
  };

  const resetForm = () => {
    setFields(INITIAL_FIELDS);
    setErrors({});
    setTouched({});
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div className="rounded-[24px] border border-[#0B7A35]/30 bg-[#EFF8F1] p-8 text-center">
        <span className="inline-block rounded-full bg-[#FECE04] px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-[#0E2A23]">
          Enquiry Received
        </span>
        <h3 className="font-display mt-4 text-2xl font-extrabold text-[#0E2A23]">
          Thank you, {safeFields.name.trim()}! Your trip enquiry is ready.
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#2D5E46]">
          Enquiry prepared for <strong>{safeFields.packageName}</strong> ({safeFields.guests}{' '}
          travellers
          {safeFields.dates ? ` · ${formatDateRange(safeFields.dates)}` : ''}) with Email{' '}
          <strong>{safeFields.email.trim()}</strong> and WhatsApp{' '}
          <strong>
            {safeFields.countryCode} {safeFields.whatsapp.trim()}
          </strong>
          .
        </p>
        <button
          type="button"
          onClick={resetForm}
          className="mt-6 rounded-full bg-[#0B7A35] px-6 py-2.5 text-sm font-extrabold text-white"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  const inputClass = (field: ContactField) =>
    `w-full rounded-xl border px-4 py-3 text-sm text-[#0E2A23] focus:bg-white focus:outline-none ${
      errors[field]
        ? 'border-[#D0141B] bg-[#FFF5F5] focus:border-[#D0141B]'
        : 'border-[#D4E8DA] bg-[#EFF8F1]/50 focus:border-[#0B7A35]'
    }`;

  const whatsappError = errors.countryCode || errors.whatsapp;

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={handleSubmit}
      className="space-y-4 rounded-[24px] border border-[#D4E8DA] bg-white p-5 shadow-sm sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="min-w-0">
          <label
            htmlFor="c-name"
            className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-[#0E2A23]"
          >
            Your Name <span className="text-[#D0141B]">*</span>
          </label>
          <input
            id="c-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={100}
            value={safeFields.name}
            onChange={(e) => updateField('name', e.target.value)}
            onBlur={() => handleBlur('name')}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'c-name-error' : undefined}
            placeholder="e.g. Alex Morgan"
            className={inputClass('name')}
          />
          {errors.name && (
            <p id="c-name-error" role="alert" className="mt-1.5 text-xs font-semibold text-[#D0141B]">
              {errors.name}
            </p>
          )}
        </div>

        <div className="min-w-0">
          <label
            htmlFor="c-email"
            className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-[#0E2A23]"
          >
            Email Address <span className="text-[#D0141B]">*</span>
          </label>
          <input
            id="c-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            value={safeFields.email}
            onChange={(e) => updateField('email', e.target.value)}
            onBlur={() => handleBlur('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'c-email-error' : undefined}
            placeholder="email@example.com"
            className={inputClass('email')}
          />
          {errors.email && (
            <p id="c-email-error" role="alert" className="mt-1.5 text-xs font-semibold text-[#D0141B]">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      {/* WhatsApp Number with Country Code */}
      <div className="min-w-0">
        <label
          htmlFor="c-whatsapp"
          className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-[#0E2A23]"
        >
          WhatsApp Number <span className="text-[#D0141B]">*</span>
        </label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <select
            id="c-country-code"
            name="countryCode"
            aria-label="WhatsApp country code"
            value={safeFields.countryCode}
            onChange={(e) => updateField('countryCode', e.target.value)}
            onBlur={() => handleBlur('countryCode')}
            aria-invalid={Boolean(errors.countryCode)}
            className={`w-full max-w-full rounded-xl border px-3 py-3 text-sm font-semibold text-[#0E2A23] focus:bg-white focus:outline-none sm:w-[205px] sm:shrink-0 ${
              errors.countryCode
                ? 'border-[#D0141B] bg-[#FFF5F5] focus:border-[#D0141B]'
                : 'border-[#D4E8DA] bg-[#EFF8F1]/50 focus:border-[#0B7A35]'
            }`}
          >
            {COUNTRY_CODES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.label}
              </option>
            ))}
          </select>

          <input
            id="c-whatsapp"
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
            aria-describedby={whatsappError ? 'c-whatsapp-error' : undefined}
            placeholder={getWhatsAppPlaceholder(safeFields.countryCode)}
            className={`${inputClass('whatsapp')} min-w-0 flex-1`}
          />
        </div>
        {whatsappError && (
          <p id="c-whatsapp-error" role="alert" className="mt-1.5 text-xs font-semibold text-[#D0141B]">
            {whatsappError}
          </p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="min-w-0">
          <label
            htmlFor="c-dates"
            className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-[#0E2A23]"
          >
            Arrival &amp; Return Dates
          </label>
          <DateRangePicker
            id="c-dates"
            name="dates"
            value={safeFields.dates}
            onChange={(val) => updateField('dates', val)}
            onBlur={() => handleBlur('dates')}
            hasError={Boolean(errors.dates)}
            errorId={errors.dates ? 'c-dates-error' : undefined}
            tone="light"
            placeholder="Pick dates on calendar"
          />
          {errors.dates && (
            <p id="c-dates-error" role="alert" className="mt-1.5 text-xs font-semibold text-[#D0141B]">
              {errors.dates}
            </p>
          )}
        </div>

        <div className="min-w-0">
          <label
            htmlFor="c-guests"
            className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-[#0E2A23]"
          >
            Travellers <span className="text-[#D0141B]">*</span>
          </label>
          <input
            id="c-guests"
            name="guests"
            type="number"
            inputMode="numeric"
            min={1}
            max={50}
            step={1}
            required
            value={safeFields.guests}
            onChange={(e) => updateField('guests', e.target.value)}
            onBlur={() => handleBlur('guests')}
            aria-invalid={Boolean(errors.guests)}
            aria-describedby={errors.guests ? 'c-guests-error' : undefined}
            className={inputClass('guests')}
          />
          {errors.guests && (
            <p id="c-guests-error" role="alert" className="mt-1.5 text-xs font-semibold text-[#D0141B]">
              {errors.guests}
            </p>
          )}
        </div>

        <div className="min-w-0">
          <label
            htmlFor="c-style"
            className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-[#0E2A23]"
          >
            Preferred Package
          </label>
          <select
            id="c-style"
            name="packageName"
            value={safeFields.packageName}
            onChange={(e) => updateField('packageName', e.target.value)}
            onBlur={() => handleBlur('packageName')}
            aria-invalid={Boolean(errors.packageName)}
            aria-describedby={errors.packageName ? 'c-style-error' : undefined}
            className={`w-full max-w-full rounded-xl border px-3 py-3 text-sm text-[#0E2A23] focus:bg-white focus:outline-none ${
              errors.packageName
                ? 'border-[#D0141B] bg-[#FFF5F5] focus:border-[#D0141B]'
                : 'border-[#D4E8DA] bg-[#EFF8F1]/50 focus:border-[#0B7A35]'
            }`}
          >
            {CONTACT_PACKAGES.map((pkg) => (
              <option key={pkg} value={pkg}>
                {pkg}
              </option>
            ))}
          </select>
          {errors.packageName && (
            <p id="c-style-error" role="alert" className="mt-1.5 text-xs font-semibold text-[#D0141B]">
              {errors.packageName}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="c-message"
          className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-[#0E2A23]"
        >
          Trip Notes &amp; Must-See Places <span className="text-[#D0141B]">*</span>
        </label>
        <textarea
          id="c-message"
          name="message"
          rows={4}
          required
          maxLength={1500}
          value={safeFields.message}
          onChange={(e) => updateField('message', e.target.value)}
          onBlur={() => handleBlur('message')}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'c-message-error' : undefined}
          placeholder="Tell us about your ideal pace, hotel preferences, or destinations..."
          className={inputClass('message')}
        />
        {errors.message && (
          <p id="c-message-error" role="alert" className="mt-1.5 text-xs font-semibold text-[#D0141B]">
            {errors.message}
          </p>
        )}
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
