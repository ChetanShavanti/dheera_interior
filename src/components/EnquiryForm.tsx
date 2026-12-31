"use client";

import { useState, useEffect } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { SubmissionOverlay } from "@/components/SubmissionOverlay";
import { useLanguage } from "@/components/LanguageProvider";
import {
  isValidIndianMobile,
  isValidEmail,
  normalizeIndianMobile,
  formatIndianMobile,
} from "@/lib/validation";
import { submitLeadForm } from "@/lib/form-handler";
import { getSavedPreferences } from "@/lib/consent";

const LOCALITIES = [
  "Baner",
  "Balewadi",
  "Wakad",
  "Hinjewadi",
  "Kothrud",
  "Pashan",
  "Aundh",
  "Viman Nagar",
  "Kharadi",
  "Ravet",
  "Pimple Saudagar",
  "Pimpri-Chinchwad (Other)",
  "Pune (Other)",
];

const BUDGET_RANGES = [
  "₹4 – ₹6 Lakhs (Starter)",
  "₹6 – ₹10 Lakhs",
  "₹10 – ₹15 Lakhs",
  "₹15 – ₹25 Lakhs",
  "₹25 Lakhs+",
];

const PROPERTY_OPTIONS = [
  "Starter 1BHK / Compact",
  "2BHK Apartment",
  "3BHK Apartment",
  "4BHK / Villa",
  "Commercial / Studio",
];

export function EnquiryForm() {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [propertyType, setPropertyType] = useState("2BHK Apartment");
  const [locality, setLocality] = useState("Baner");
  const [budget, setBudget] = useState("₹4 – ₹6 Lakhs (Starter)");
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<{
    referenceId: string;
    message: string;
    provider: string;
  } | null>(null);

  useEffect(() => {
    const saved = getSavedPreferences();
    if (!saved) return;
    if (saved.propertyType === "1bhk_2bhk") setPropertyType("Starter 1BHK / Compact");
    if (saved.propertyType === "2bhk") setPropertyType("2BHK Apartment");
    if (saved.propertyType === "3bhk") setPropertyType("3BHK Apartment");
    if (saved.propertyType === "4bhk_villa") setPropertyType("4BHK / Villa");
    if (saved.propertyType === "commercial") setPropertyType("Commercial / Studio");
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (name.trim().length < 2) {
      nextErrors.name = "Please enter your full name.";
    }
    if (!isValidIndianMobile(mobile)) {
      nextErrors.mobile =
        "Enter a valid 10-digit Indian mobile number (starting with 6–9).";
    }
    if (!isValidEmail(email)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const res = await submitLeadForm({
        source: "consultation_enquiry",
        name: name.trim(),
        phone: formatIndianMobile(normalizeIndianMobile(mobile)),
        email: email.trim(),
        propertyType,
        locality,
        budget,
        message: message.trim(),
      });
      setSubmitted({
        referenceId: res.referenceId,
        message: res.message,
        provider: res.provider,
      });
    } catch (err) {
      setErrors({
        submit:
          err instanceof Error
            ? err.message
            : "Unable to send your enquiry right now.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-8 text-center sm:p-10">
        <CheckCircle2
          className="mx-auto h-10 w-10 text-[var(--color-sage)]"
          aria-hidden="true"
        />
        <h3 className="mt-4 font-heading text-3xl font-semibold text-[var(--color-text)]">
          {t.form.successTitle}
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[var(--color-text-muted)]">
          {submitted.message}
        </p>
        <p className="mt-4 inline-flex rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-1 text-xs font-medium text-[var(--color-text)]">
          Reference ID: {submitted.referenceId}
        </p>
        {submitted.provider === "mock" && (
          <p className="mt-3 text-xs text-[var(--color-text-subtle)]">
            Local preview mode active — configure Google Sheets, Web3Forms, or
            Formspree in <code>.env.local</code> for live lead capture.
          </p>
        )}
        <button
          type="button"
          onClick={() => {
            setSubmitted(null);
            setMessage("");
          }}
          className="mt-6 cursor-pointer rounded-md border border-[var(--color-border-strong)] px-5 py-2.5 text-sm font-medium text-[var(--color-text)] hover:bg-[var(--color-surface)]"
        >
          {t.form.another}
        </button>
      </div>
    );
  }

  return (
    <>
      <SubmissionOverlay
        visible={submitting}
        title={t.form.overlayTitle}
        subtitle={t.form.overlaySubtitle}
      />
      <form
        onSubmit={handleSubmit}
        noValidate
        aria-busy={submitting}
        className="space-y-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-6 sm:p-8"
      >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enq-name"
            className="mb-1.5 block text-xs font-medium text-[var(--color-text)]"
          >
            {t.form.name}
          </label>
          <input
            id="enq-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Ananya Deshmukh"
            className="w-full rounded-md border border-[var(--color-border-strong)] bg-[var(--color-surface)]/40 px-3.5 py-2.5 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-subtle)]/70"
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-700" role="alert">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="enq-mobile"
            className="mb-1.5 block text-xs font-medium text-[var(--color-text)]"
          >
            {t.form.mobile}
          </label>
          <div className="flex">
            <span className="inline-flex items-center rounded-l-md border border-r-0 border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3 text-sm text-[var(--color-text-muted)]">
              +91
            </span>
            <input
              id="enq-mobile"
              name="tel"
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              required
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="98XXX XXXXX"
              className="w-full rounded-r-md border border-[var(--color-border-strong)] bg-[var(--color-surface)]/40 px-3.5 py-2.5 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-subtle)]/70"
            />
          </div>
          {errors.mobile && (
            <p className="mt-1 text-xs text-red-700" role="alert">
              {errors.mobile}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enq-email"
            className="mb-1.5 block text-xs font-medium text-[var(--color-text)]"
          >
            {t.form.email}
          </label>
          <input
            id="enq-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-md border border-[var(--color-border-strong)] bg-[var(--color-surface)]/40 px-3.5 py-2.5 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-subtle)]/70"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-700" role="alert">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="enq-property"
            className="mb-1.5 block text-xs font-medium text-[var(--color-text)]"
          >
            {t.form.property}
          </label>
          <select
            id="enq-property"
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
            className="w-full rounded-md border border-[var(--color-border-strong)] bg-[var(--color-surface)]/40 px-3.5 py-2.5 text-sm text-[var(--color-text)]"
          >
            {PROPERTY_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enq-locality"
            className="mb-1.5 block text-xs font-medium text-[var(--color-text)]"
          >
            {t.form.locality}
          </label>
          <select
            id="enq-locality"
            value={locality}
            onChange={(e) => setLocality(e.target.value)}
            className="w-full rounded-md border border-[var(--color-border-strong)] bg-[var(--color-surface)]/40 px-3.5 py-2.5 text-sm text-[var(--color-text)]"
          >
            {LOCALITIES.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="enq-budget"
            className="mb-1.5 block text-xs font-medium text-[var(--color-text)]"
          >
            {t.form.budget}
          </label>
          <select
            id="enq-budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full rounded-md border border-[var(--color-border-strong)] bg-[var(--color-surface)]/40 px-3.5 py-2.5 text-sm text-[var(--color-text)]"
          >
            {BUDGET_RANGES.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="enq-message"
          className="mb-1.5 block text-xs font-medium text-[var(--color-text)]"
        >
          {t.form.message}
        </label>
        <textarea
          id="enq-message"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={t.form.messagePlaceholder}
          className="w-full rounded-md border border-[var(--color-border-strong)] bg-[var(--color-surface)]/40 px-3.5 py-2.5 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-subtle)]/70"
        />
      </div>

      {errors.submit && (
        <p className="text-xs text-red-700" role="alert">
          {errors.submit}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[var(--color-sage)] px-6 py-3 text-sm font-medium text-[var(--color-bg)] transition-colors hover:bg-[var(--color-sage-hover)] disabled:cursor-wait disabled:opacity-75"
      >
        {submitting ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          <Send className="h-4 w-4" aria-hidden="true" />
        )}
        {submitting ? t.form.submitting : t.form.submit}
      </button>

      <p className="text-center text-[11px] text-[var(--color-text-subtle)]">
        {t.form.consent}
      </p>
      </form>
    </>
  );
}
